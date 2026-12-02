(() => {
  const backend = {
    enabled: false,
    client: null,
    isAdmin: () => false,

    async verifyAdmin() {
      return false;
    },

    async getSession() {
      return null;
    },

    async signIn() {
      throw new Error("ยังไม่มีระบบผู้ดูแลบน backend ในขณะนี้");
    },

    async signOut() {
      sessionStorage.removeItem("krasang_staff_user");
    },

    async importLocalContent() {},
    async hydrate() {},
    queueWrite() {}
  };

  window.KrasangBackend = backend;
  backend.ready = Promise.resolve();
})();
