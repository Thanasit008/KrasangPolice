(() => {
  const config = window.KRASANG_BACKEND_CONFIG || {};
  const apiUrl = String(config.apiUrl || "").replace(/\/$/, "");
  const tokenKey = "krasang_admin_token";
  const pendingWrites = new Map();
  let adminSession = false;

  const request = async (path, options = {}) => {
    const token = sessionStorage.getItem(tokenKey);
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(`${apiUrl}${path}`, { ...options, headers });
    let data = {};
    try {
      data = await response.json();
    } catch (_) {}
    if (!response.ok) {
      const error = new Error(data.error || `API error ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return data;
  };

  const backend = {
    enabled: true,
    client: null,
    isAdmin: () => adminSession,

    async verifyAdmin() {
      const token = sessionStorage.getItem(tokenKey);
      if (!token) {
        adminSession = false;
        return false;
      }

      for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
          await request("/api/session");
          adminSession = true;
          return true;
        } catch (error) {
          if (error.status === 401 || error.status === 403) {
            sessionStorage.removeItem(tokenKey);
            sessionStorage.removeItem("krasang_staff_user");
            adminSession = false;
            return false;
          }
          if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
        }
      }

      adminSession = true;
      return true;
    },

    async getSession() {
      if (!(await backend.verifyAdmin())) return null;
      const token = sessionStorage.getItem(tokenKey);
      if (!token) return null;
      try {
        const data = await request("/api/session");
        return data.user;
      } catch (error) {
        if (error.status === 401 || error.status === 403) {
          sessionStorage.removeItem(tokenKey);
          sessionStorage.removeItem("krasang_staff_user");
          adminSession = false;
          return null;
        }
        const email = sessionStorage.getItem("krasang_staff_user");
        return email ? { email } : null;
      }
    },

    async signIn(email, password) {
      const data = await request("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      sessionStorage.setItem(tokenKey, data.token);
      sessionStorage.setItem("krasang_staff_user", data.user.email);
      adminSession = true;
      await backend.hydrate();
      return { data: { user: data.user } };
    },

    async signOut() {
      adminSession = false;
      sessionStorage.removeItem(tokenKey);
      sessionStorage.removeItem("krasang_staff_user");
      try {
        await request("/api/logout", { method: "POST", body: "{}" });
      } catch (_) {}
    },

    async hydrate() {
      try {
        const content = await request("/api/content");
        Object.entries(content).forEach(([key, value]) => {
          try {
            localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
          } catch (error) {
            console.warn(`บันทึก cache ไม่สำเร็จ: ${key}`, error);
          }
        });
      } catch (error) {
        console.warn("โหลดข้อมูลจาก API ไม่สำเร็จ", error);
      }
    },

    async importLocalContent() {
      if (!adminSession) return;
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (!key?.startsWith("krasang_") || !key.endsWith("_data")) continue;
        const serializedValue = localStorage.getItem(key);
        if (serializedValue !== null) await backend.writeNow(key, serializedValue);
      }
    },

    async writeNow(key, serializedValue) {
      if (!adminSession) return;
      let value;
      try {
        value = JSON.parse(serializedValue);
      } catch (_) {
        value = serializedValue;
      }
      try {
        await request(`/api/content/${encodeURIComponent(key)}`, {
          method: "PUT",
          body: JSON.stringify(value)
        });
      } catch (error) {
        console.warn(`บันทึกข้อมูล ${key} ไม่สำเร็จ`, error);
      }
    },

    queueWrite(key, serializedValue) {
      if (!adminSession) return;
      clearTimeout(pendingWrites.get(key));
      const timer = setTimeout(() => {
        pendingWrites.delete(key);
        backend.writeNow(key, serializedValue);
      }, 250);
      pendingWrites.set(key, timer);
    }
  };

  window.KrasangBackend = backend;
  backend.ready = (async () => {
    await backend.hydrate();
    await backend.verifyAdmin();
  })();
})();
