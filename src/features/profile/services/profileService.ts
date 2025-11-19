import { UserProfile } from "../types";

const KEY = "user_profile";

export const profileService = {
  get(): UserProfile | null {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  },

  save(profile: UserProfile) {
    localStorage.setItem(KEY, JSON.stringify(profile));
  },

  clear() {
    localStorage.removeItem(KEY);
  }
};
