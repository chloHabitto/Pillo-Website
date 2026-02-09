export type ScheduleType = "everyday" | "specific_days" | "cyclical" | "as_needed";
export type TimeFrameType = "morning" | "afternoon" | "evening" | "night";

export interface MedicationFormData {
  name: string;
  strengths: { id: string; value: string; unit: string }[];
  dosingType: "fixed" | "flexible";
  selectedStrengths: string[];
  fixedQuantity: number;
  schedule: {
    type: ScheduleType;
    specificDays?: number[];
    cycleOnDays?: number;
    cycleOffDays?: number;
    timeMode: "specific" | "timeframe";
    specificTimes: string[];
    timeFrames: { id: string; type: TimeFrameType }[];
    startDate: string;
    endDate: string | null;
  };
  form: string;
  customForm: string;
  shape: string;
  showLine: boolean;
  colorLeft: string;
  colorRight: string | null;
  colorBackground: string;
}

export const STRENGTH_UNITS = ["mg", "g", "mcg", "mL", "IU", "%"] as const;

export const FORM_OPTIONS = [
  "Tablet",
  "Capsule",
  "Extended-Release",
  "Liquid",
  "Cream",
  "Drops",
  "Gel",
  "Ointment",
  "Patch",
  "Injection",
  "Inhaler",
  "Spray",
  "Powder",
  "Suppository",
  "Lozenge",
  "Foam",
  "Topical",
  "Other",
] as const;

export const PILL_SHAPES = [
  { id: "capsule", label: "Capsule" },
  { id: "round", label: "Round" },
  { id: "oval", label: "Oval" },
  { id: "oblong", label: "Oblong" },
  { id: "triangle", label: "Triangle" },
  { id: "square", label: "Square" },
  { id: "diamond", label: "Diamond" },
  { id: "pentagon", label: "Pentagon" },
  { id: "hexagon", label: "Hexagon" },
  { id: "bottle", label: "Bottle" },
  { id: "cream-tube", label: "Cream tube" },
  { id: "dropper", label: "Dropper" },
  { id: "inhaler", label: "Inhaler" },
  { id: "syringe", label: "Syringe" },
  { id: "patch", label: "Patch" },
] as const;

export const PILL_COLORS = [
  "white",
  "blue",
  "pink",
  "yellow",
  "green",
  "purple",
  "red",
  "orange",
  "teal",
  "gray",
  "brown",
  "beige",
] as const;

export const BACKGROUND_COLORS = [
  "white",
  "light-blue",
  "light-pink",
  "light-yellow",
  "light-green",
  "light-purple",
] as const;

export const DEFAULT_FORM_DATA: MedicationFormData = {
  name: "",
  strengths: [{ id: crypto.randomUUID(), value: "", unit: "mg" }],
  dosingType: "fixed",
  selectedStrengths: [],
  fixedQuantity: 1,
  schedule: {
    type: "everyday",
    timeMode: "timeframe",
    specificTimes: [],
    timeFrames: [],
    startDate: new Date().toISOString().slice(0, 10),
    endDate: null,
  },
  form: "Tablet",
  customForm: "",
  shape: "capsule",
  showLine: false,
  colorLeft: "blue",
  colorRight: null,
  colorBackground: "white",
};
