export type TimeFrame = "morning" | "afternoon" | "evening" | "night";
export type ScheduleType = "everyday" | "specific_days" | "cyclical" | "as_needed";
export type IntakeStatus = "taken" | "skipped" | "missed";
export type SelectionRule = "exactly_one" | "any";

export interface Database {
  public: {
    Tables: {
      medications: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          form: string;
          custom_form_name: string | null;
          strength: string;
          strength_unit: string;
          shape: string;
          shape_line: boolean;
          color_left: string;
          color_right: string | null;
          color_background: string;
          photo_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["medications"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["medications"]["Insert"]>;
      };
      medication_groups: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          time_frame: TimeFrame;
          reminder_time: string | null;
          selection_rule: SelectionRule;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["medication_groups"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["medication_groups"]["Insert"]>;
      };
      dose_configurations: {
        Row: {
          id: string;
          user_id: string;
          group_id: string;
          medication_id: string;
          quantity: number;
          display_name: string | null;
          schedule_type: ScheduleType;
          schedule_data: Record<string, unknown>;
          start_date: string;
          end_date: string | null;
          is_flexible: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["dose_configurations"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["dose_configurations"]["Insert"]>;
      };
      stock_sources: {
        Row: {
          id: string;
          user_id: string;
          medication_id: string;
          quantity: number;
          expiry_date: string | null;
          added_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["stock_sources"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["stock_sources"]["Insert"]>;
      };
      intake_logs: {
        Row: {
          id: string;
          user_id: string;
          dose_configuration_id: string;
          taken_at: string;
          status: IntakeStatus;
        };
        Insert: Omit<Database["public"]["Tables"]["intake_logs"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["intake_logs"]["Insert"]>;
      };
    };
  };
}
