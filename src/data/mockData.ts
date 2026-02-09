import type { Medication, IntakeRecord } from "../types";

export const medications: Medication[] = [
  {
    id: "1",
    name: "Concerta",
    form: "Tablet",
    strength: "18mg/32mg",
    color: "hsl(210, 70%, 52%)",
    schedule: ["morning"],
    dosageOptions: ["18mg", "32mg"],
  },
  {
    id: "2",
    name: "Bufrion",
    form: "Tablet",
    strength: "100mg",
    color: "hsl(340, 70%, 65%)",
    schedule: ["morning"],
  },
  {
    id: "3",
    name: "Folic Acid",
    form: "Tablet",
    strength: "18mg",
    color: "hsl(45, 90%, 55%)",
    schedule: ["morning"],
  },
  {
    id: "4",
    name: "Vitamin D",
    form: "Capsule",
    strength: "1000IU",
    color: "hsl(100, 50%, 45%)",
    schedule: ["afternoon"],
  },
  {
    id: "5",
    name: "Melatonin",
    form: "Tablet",
    strength: "3mg/5mg",
    color: "hsl(270, 50%, 60%)",
    schedule: ["evening"],
    dosageOptions: ["3mg", "5mg"],
  },
];

// Mock intake log for history
export const intakeLogs: IntakeRecord[] = [
  { id: "1", medicationId: "1", medicationName: "Concerta", date: "2025-02-09", time: "08:00", status: "taken" },
  { id: "2", medicationId: "2", medicationName: "Bufrion", date: "2025-02-09", time: "08:05", status: "taken" },
  { id: "3", medicationId: "3", medicationName: "Folic Acid", date: "2025-02-09", time: "08:10", status: "taken" },
  { id: "4", medicationId: "4", medicationName: "Vitamin D", date: "2025-02-08", time: "14:00", status: "taken" },
  { id: "5", medicationId: "5", medicationName: "Melatonin", date: "2025-02-08", time: "21:30", status: "skipped" },
  { id: "6", medicationId: "1", medicationName: "Concerta", date: "2025-02-08", time: "08:00", status: "taken" },
  { id: "7", medicationId: "2", medicationName: "Bufrion", date: "2025-02-08", time: "08:05", status: "taken" },
  { id: "8", medicationId: "3", medicationName: "Folic Acid", date: "2025-02-08", time: "08:10", status: "taken" },
];
