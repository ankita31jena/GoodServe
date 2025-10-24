-- Create enums for donation status and food categories
CREATE TYPE donation_status AS ENUM (
  'available',
  'requested', 
  'confirmed',
  'picked_up',
  'completed',
  'cancelled'
);

CREATE TYPE food_category AS ENUM (
  'vegetables',
  'fruits',
  'grains',
  'dairy',
  'meat',
  'prepared_meals',
  'baked_goods',
  'beverages',
  'other'
);

CREATE TYPE request_status AS ENUM (
  'pending',
  'approved',
  'rejected',
  'completed',
  'cancelled'
);

-- Restaurant Profiles Table
CREATE TABLE restaurant_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  restaurant_name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  phone TEXT,
  cuisine_type TEXT,
  business_hours TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- NGO Profiles Table
CREATE TABLE ngo_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  organization_name TEXT NOT NULL,
  registration_number TEXT,
  address TEXT,
  city TEXT,
  phone TEXT,
  service_areas TEXT,
  beneficiary_info TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Donations Table
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id UUID REFERENCES restaurant_profiles(id) ON DELETE CASCADE NOT NULL,
  food_name TEXT NOT NULL,
  category food_category NOT NULL,
  quantity DECIMAL NOT NULL,
  unit TEXT NOT NULL,
  expiry_datetime TIMESTAMPTZ NOT NULL,
  description TEXT,
  pickup_instructions TEXT,
  dietary_info TEXT[],
  image_url TEXT,
  status donation_status DEFAULT 'available',
  pickup_time_start TIMESTAMPTZ,
  pickup_time_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Donation Requests Table
CREATE TABLE donation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id UUID REFERENCES donations(id) ON DELETE CASCADE NOT NULL,
  ngo_id UUID REFERENCES ngo_profiles(id) ON DELETE CASCADE NOT NULL,
  status request_status DEFAULT 'pending',
  request_message TEXT,
  pickup_time TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Notifications Table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  related_id UUID,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Feedback/Ratings Table
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id UUID REFERENCES donations(id) ON DELETE CASCADE NOT NULL,
  from_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  to_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE restaurant_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ngo_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE donation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Restaurant Profiles RLS Policies
CREATE POLICY "Restaurant users can view their own profile"
  ON restaurant_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Restaurant users can insert their own profile"
  ON restaurant_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Restaurant users can update their own profile"
  ON restaurant_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "NGOs can view restaurant profiles"
  ON restaurant_profiles FOR SELECT
  USING (has_role(auth.uid(), 'ngo'));

-- NGO Profiles RLS Policies
CREATE POLICY "NGO users can view their own profile"
  ON ngo_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "NGO users can insert their own profile"
  ON ngo_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "NGO users can update their own profile"
  ON ngo_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Restaurants can view NGO profiles"
  ON ngo_profiles FOR SELECT
  USING (has_role(auth.uid(), 'restaurant'));

-- Donations RLS Policies
CREATE POLICY "Restaurants can manage their own donations"
  ON donations FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM restaurant_profiles
      WHERE restaurant_profiles.id = donations.restaurant_id
      AND restaurant_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "NGOs can view available donations"
  ON donations FOR SELECT
  USING (has_role(auth.uid(), 'ngo'));

-- Donation Requests RLS Policies
CREATE POLICY "NGOs can manage their own requests"
  ON donation_requests FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM ngo_profiles
      WHERE ngo_profiles.id = donation_requests.ngo_id
      AND ngo_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Restaurants can view requests for their donations"
  ON donation_requests FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM donations
      JOIN restaurant_profiles ON donations.restaurant_id = restaurant_profiles.id
      WHERE donations.id = donation_requests.donation_id
      AND restaurant_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Restaurants can update requests for their donations"
  ON donation_requests FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM donations
      JOIN restaurant_profiles ON donations.restaurant_id = restaurant_profiles.id
      WHERE donations.id = donation_requests.donation_id
      AND restaurant_profiles.user_id = auth.uid()
    )
  );

-- Notifications RLS Policies
CREATE POLICY "Users can view their own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert notifications"
  ON notifications FOR INSERT
  WITH CHECK (true);

-- Feedback RLS Policies
CREATE POLICY "Users can view feedback about them"
  ON feedback FOR SELECT
  USING (auth.uid() = to_user_id OR auth.uid() = from_user_id);

CREATE POLICY "Users can create feedback"
  ON feedback FOR INSERT
  WITH CHECK (auth.uid() = from_user_id);

-- Triggers for updated_at columns
CREATE TRIGGER update_restaurant_profiles_updated_at
  BEFORE UPDATE ON restaurant_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ngo_profiles_updated_at
  BEFORE UPDATE ON ngo_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_donations_updated_at
  BEFORE UPDATE ON donations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_donation_requests_updated_at
  BEFORE UPDATE ON donation_requests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE donations;
ALTER PUBLICATION supabase_realtime ADD TABLE donation_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;