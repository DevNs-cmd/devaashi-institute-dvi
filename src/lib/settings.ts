import { getDb } from "./db";

export interface VerifiedStats {
  verified: boolean;
  students_trained: string;
  courses_offered: string;
  placement_rate: string;
  years_established: string;
}

export interface ContactInfo {
  verified: boolean;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export function getInstituteSettings(): {
  verified_stats: VerifiedStats;
  contact_info: ContactInfo;
} {
  const db = getDb();
  const rows = db.prepare("SELECT key, value_json FROM institute_settings").all() as {
    key: string;
    value_json: string;
  }[];

  const map: Record<string, unknown> = {};
  for (const r of rows) {
    map[r.key] = JSON.parse(r.value_json);
  }

  return {
    verified_stats: (map.verified_stats as VerifiedStats) || {
      verified: false,
      students_trained: "",
      courses_offered: "22",
      placement_rate: "",
      years_established: "",
    },
    contact_info: (map.contact_info as ContactInfo) || {
      verified: false,
      address: "Institute address pending admin verification",
      phone: "Phone number pending admin verification",
      email: "admissions@devaashi.edu.in",
      hours: "Mon–Sat, 8:00 AM – 7:00 PM (Admin to verify)",
    },
  };
}
