export const userProfileService = {
  getUserId() {
    return localStorage.getItem("userId");
  },

  getKey() {
    const userId = this.getUserId();
    return userId ? `profile_${userId}` : "profile_guest";
  },

  getProfile() {
    const key = this.getKey();
    return JSON.parse(localStorage.getItem(key) || "null");
  },

  saveProfile(profile: any) {
    const key = this.getKey();
    localStorage.setItem(key, JSON.stringify(profile));
  },

  initIfMissing() {
    const existing = this.getProfile();
    if (existing) return existing;

    const baseProfile = {
      name: "",
      age: "",
      gender: "",
      phone: this.getUserId(), // شماره موبایل به عنوان مقدار اولیه
      createdAt: new Date().toISOString(),
    };

    this.saveProfile(baseProfile);
    return baseProfile;
  }
};
