-- Enums
CREATE TYPE time_frame AS ENUM ('morning', 'afternoon', 'evening', 'night');
CREATE TYPE schedule_type AS ENUM ('everyday', 'specific_days', 'cyclical', 'as_needed');
CREATE TYPE intake_status AS ENUM ('taken', 'skipped', 'missed');
CREATE TYPE selection_rule AS ENUM ('exactly_one', 'any');

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- medications
CREATE TABLE medications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  form TEXT NOT NULL,
  custom_form_name TEXT,
  strength TEXT NOT NULL,
  strength_unit TEXT NOT NULL,
  shape TEXT DEFAULT 'capsule',
  shape_line BOOLEAN DEFAULT false,
  color_left TEXT DEFAULT 'blue',
  color_right TEXT,
  color_background TEXT DEFAULT 'white',
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_medications_updated_at
  BEFORE UPDATE ON medications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_medications_user_id ON medications(user_id);

ALTER TABLE medications ENABLE ROW LEVEL SECURITY;

CREATE POLICY medications_select ON medications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY medications_insert ON medications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY medications_update ON medications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY medications_delete ON medications FOR DELETE USING (auth.uid() = user_id);

-- medication_groups
CREATE TABLE medication_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  time_frame time_frame NOT NULL,
  reminder_time TIME,
  selection_rule selection_rule DEFAULT 'exactly_one',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_medication_groups_updated_at
  BEFORE UPDATE ON medication_groups
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_medication_groups_user_id ON medication_groups(user_id);

ALTER TABLE medication_groups ENABLE ROW LEVEL SECURITY;

CREATE POLICY medication_groups_select ON medication_groups FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY medication_groups_insert ON medication_groups FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY medication_groups_update ON medication_groups FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY medication_groups_delete ON medication_groups FOR DELETE USING (auth.uid() = user_id);

-- dose_configurations
CREATE TABLE dose_configurations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  group_id UUID NOT NULL REFERENCES medication_groups(id) ON DELETE CASCADE,
  medication_id UUID NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  display_name TEXT,
  schedule_type schedule_type DEFAULT 'everyday',
  schedule_data JSONB DEFAULT '{}',
  start_date DATE DEFAULT CURRENT_DATE,
  end_date DATE,
  is_flexible BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_dose_configurations_updated_at
  BEFORE UPDATE ON dose_configurations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_dose_configurations_user_id ON dose_configurations(user_id);
CREATE INDEX idx_dose_configurations_group_id ON dose_configurations(group_id);
CREATE INDEX idx_dose_configurations_medication_id ON dose_configurations(medication_id);

ALTER TABLE dose_configurations ENABLE ROW LEVEL SECURITY;

CREATE POLICY dose_configurations_select ON dose_configurations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY dose_configurations_insert ON dose_configurations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY dose_configurations_update ON dose_configurations FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY dose_configurations_delete ON dose_configurations FOR DELETE USING (auth.uid() = user_id);

-- stock_sources
CREATE TABLE stock_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  medication_id UUID NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 0,
  expiry_date DATE,
  added_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_stock_sources_user_id ON stock_sources(user_id);
CREATE INDEX idx_stock_sources_medication_id ON stock_sources(medication_id);

ALTER TABLE stock_sources ENABLE ROW LEVEL SECURITY;

CREATE POLICY stock_sources_select ON stock_sources FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY stock_sources_insert ON stock_sources FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY stock_sources_update ON stock_sources FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY stock_sources_delete ON stock_sources FOR DELETE USING (auth.uid() = user_id);

-- intake_logs
CREATE TABLE intake_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  dose_configuration_id UUID NOT NULL REFERENCES dose_configurations(id) ON DELETE CASCADE,
  taken_at TIMESTAMPTZ DEFAULT now(),
  status intake_status DEFAULT 'taken'
);

CREATE INDEX idx_intake_logs_user_id ON intake_logs(user_id);
CREATE INDEX idx_intake_logs_dose_config_taken ON intake_logs(dose_configuration_id, taken_at);

ALTER TABLE intake_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY intake_logs_select ON intake_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY intake_logs_insert ON intake_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY intake_logs_update ON intake_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY intake_logs_delete ON intake_logs FOR DELETE USING (auth.uid() = user_id);
