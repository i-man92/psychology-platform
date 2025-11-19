export interface UserProfile {
  fullName?: string;
  familyName?: string;
  birthDate?: string;    // ISO string yyyy-mm-dd
  gender?: "male" | "female" | "other" | "";
  phone?: string;        // read-only (from auth)
  education?: string;
  occupation?: string;
  maritalStatus?: string;
}
