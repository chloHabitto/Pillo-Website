export type TimeOfDay = "morning" | "afternoon" | "evening";

export interface Medication {
  id: string;
  name: string;
  form: string;
  strength: string;
  color: string; // CSS color or name for pill dot
  schedule: TimeOfDay[];
  dosageOptions?: string[]; // e.g. ["18mg", "32mg"]
}

export interface IntakeRecord {
  id: string;
  medicationId: string;
  medicationName: string;
  date: string; // YYYY-MM-DD
  time: string;
  status: "taken" | "skipped";
}
