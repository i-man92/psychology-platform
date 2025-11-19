export const historyService = {
  getUserId() {
    return localStorage.getItem("userId");
  },

  getKey() {
    const userId = this.getUserId();
    return userId ? `history_${userId}` : "history_guest";
  },

  getAll() {
    const key = this.getKey();
    return JSON.parse(localStorage.getItem(key) || "[]");
  },

  getById(id: string) {
    return this.getAll().find((item: any) => item.id === id);
  },

  add(entry: any) {
    const key = this.getKey();
    const all = this.getAll();
    all.push(entry);
    localStorage.setItem(key, JSON.stringify(all));
  },

  remove(id: string) {
    const key = this.getKey();
    const all = this.getAll().filter((x: any) => x.id !== id);
    localStorage.setItem(key, JSON.stringify(all));
  },

  clearAll() {
    const key = this.getKey();
    localStorage.removeItem(key);
  },

  groupByTest() {
    const all = this.getAll();
    const groups: any = {};

    all.forEach((item: any) => {
      if (!groups[item.testId]) groups[item.testId] = [];
      groups[item.testId].push(item);
    });

    return groups;
  }
};
