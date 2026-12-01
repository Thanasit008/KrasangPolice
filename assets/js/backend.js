(() => {
  const config = window.KRASANG_BACKEND_CONFIG || {};
  const configured = Boolean(
    config.apiKey
    && config.authDomain
    && config.projectId
    && config.appId
  );

  let app = null;
  let auth = null;
  let db = null;
  let adminSession = false;
  const pendingWrites = new Map();

  if (configured && window.firebase) {
    app = window.firebase.apps?.length ? window.firebase.app() : window.firebase.initializeApp(config);
    auth = window.firebase.auth(app);
    db = window.firebase.firestore(app);
  }

  const backend = {
    enabled: Boolean(auth && db),
    client: db,
    isAdmin: () => adminSession,

    async verifyAdmin(user) {
      if (!db || !user) return false;
      const uidDoc = await db.collection("admins").doc(user.uid).get();
      let allowed = uidDoc.exists;

      if (!allowed) {
        const emailDoc = await db.collection("admins").doc(`email_${(user.email || "").trim().toLowerCase()}`).get();
        allowed = emailDoc.exists;
      }

      adminSession = allowed;
      return allowed;
    },

    async getSession() {
      if (!auth) return null;
      const user = auth.currentUser;
      if (!user) {
        adminSession = false;
        return null;
      }
      await backend.verifyAdmin(user);
      return adminSession ? user : null;
    },

    async signIn(email, password) {
      if (!auth || !db) {
        throw new Error("ยังไม่ได้ตั้งค่า Firebase กรุณาเพิ่ม Firebase configuration ก่อน");
      }

      const credential = await auth.signInWithEmailAndPassword(email, password);
      const user = credential.user;
      if (!(await backend.verifyAdmin(user))) {
        await auth.signOut();
        throw new Error("บัญชีนี้ยังไม่ได้รับสิทธิ์ผู้ดูแลเว็บไซต์");
      }

      await backend.importLocalContent();
      await backend.hydrate();
      return { data: { user } };
    },

    async importLocalContent() {
      if (!db || !adminSession) return;
      const contentRef = db.collection("site_content");

      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (!key?.startsWith("krasang_") || !key.endsWith("_data")) continue;

        let content;
        try {
          content = JSON.parse(localStorage.getItem(key));
        } catch (_) {
          continue;
        }

        const docId = encodeURIComponent(key).replace(/%/g, "_");
        const existing = await contentRef.doc(docId).get();
        if (existing.exists) continue;

        await contentRef.doc(docId).set({
          storage_key: key,
          content,
          updated_at: window.firebase.firestore.FieldValue.serverTimestamp(),
          updated_by: auth.currentUser?.uid || null
        });
      }
    },

    async hydrate() {
      if (!db) return;
      const snapshot = await db.collection("site_content").get();
      snapshot.forEach((doc) => {
        const row = doc.data();
        if (!row?.storage_key) return;
        try {
          localStorage.setItem(row.storage_key, JSON.stringify(row.content));
        } catch (error) {
          console.warn(`บันทึก cache ไม่สำเร็จ: ${row.storage_key}`, error);
        }
      });
    },

    async signOut() {
      adminSession = false;
      if (auth) await auth.signOut();
    },

    queueWrite(key, serializedValue) {
      if (!db || !adminSession) return;
      clearTimeout(pendingWrites.get(key));

      const timer = setTimeout(async () => {
        pendingWrites.delete(key);
        let content;
        try {
          content = JSON.parse(serializedValue);
        } catch (error) {
          console.error(`ข้อมูล ${key} ไม่ใช่ JSON ที่ถูกต้อง`, error);
          return;
        }

        const docId = encodeURIComponent(key).replace(/%/g, "_");
        try {
          await db.collection("site_content").doc(docId).set({
            storage_key: key,
            content,
            updated_at: window.firebase.firestore.FieldValue.serverTimestamp(),
            updated_by: auth.currentUser?.uid || null
          }, { merge: true });
        } catch (error) {
          console.error(`บันทึกข้อมูลส่วนกลางไม่สำเร็จ: ${key}`, error);
        }
      }, 250);

      pendingWrites.set(key, timer);
    }
  };

  window.KrasangBackend = backend;
  backend.ready = (async () => {
    if (!auth || !db) return;

    await new Promise((resolve) => {
      const unsubscribe = auth.onAuthStateChanged(() => {
        unsubscribe();
        resolve();
      });
    });

    const user = auth.currentUser;
    if (user) {
      await backend.verifyAdmin(user);
      if (adminSession) await backend.importLocalContent();
    }
    await backend.hydrate();
  })();
})();
