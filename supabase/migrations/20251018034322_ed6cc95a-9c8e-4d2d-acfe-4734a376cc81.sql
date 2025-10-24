-- Create gamification tables
CREATE TABLE IF NOT EXISTS public.user_points (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  total_points integer DEFAULT 0,
  level integer DEFAULT 1,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS public.badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  icon text,
  points_required integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  badge_id uuid NOT NULL REFERENCES public.badges(id),
  earned_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- Create donation templates table
CREATE TABLE IF NOT EXISTS public.donation_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid NOT NULL REFERENCES public.restaurant_profiles(id),
  template_name text NOT NULL,
  food_name text NOT NULL,
  category public.food_category NOT NULL,
  quantity numeric NOT NULL,
  unit text NOT NULL,
  description text,
  dietary_info text[],
  pickup_instructions text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_points
CREATE POLICY "Users can view their own points"
  ON public.user_points FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own points"
  ON public.user_points FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can update points"
  ON public.user_points FOR UPDATE
  USING (true);

-- RLS Policies for badges
CREATE POLICY "Anyone can view badges"
  ON public.badges FOR SELECT
  USING (true);

-- RLS Policies for user_badges
CREATE POLICY "Users can view their own badges"
  ON public.user_badges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "System can award badges"
  ON public.user_badges FOR INSERT
  WITH CHECK (true);

-- RLS Policies for donation_templates
CREATE POLICY "Restaurants can manage their own templates"
  ON public.donation_templates FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.restaurant_profiles
      WHERE restaurant_profiles.id = donation_templates.restaurant_id
        AND restaurant_profiles.user_id = auth.uid()
    )
  );

-- Add triggers for updated_at
CREATE TRIGGER update_user_points_updated_at
  BEFORE UPDATE ON public.user_points
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_donation_templates_updated_at
  BEFORE UPDATE ON public.donation_templates
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default badges
INSERT INTO public.badges (name, description, icon, points_required) VALUES
  ('First Donation', 'Made your first donation', '🌟', 0),
  ('Generous Giver', 'Made 10 donations', '🎁', 100),
  ('Super Saver', 'Made 50 donations', '🏆', 500),
  ('Food Hero', 'Made 100 donations', '👑', 1000),
  ('First Request', 'Made your first request', '🌟', 0),
  ('Active Helper', 'Made 10 requests', '🎁', 100),
  ('Community Champion', 'Made 50 requests', '🏆', 500),
  ('Impact Leader', 'Made 100 requests', '👑', 1000);

-- Enable realtime for gamification tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_points;
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_badges;