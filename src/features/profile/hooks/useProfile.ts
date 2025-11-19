import { useEffect, useState } from "react";
import { userProfileService } from "../userProfileService";

export function useProfile() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const p = userProfileService.initIfMissing();
    setProfile(p);
  }, []);

  function updateProfile(newData: any) {
    const updated = { ...profile, ...newData };
    userProfileService.saveProfile(updated);
    setProfile(updated);
  }

  return { profile, updateProfile };
}
