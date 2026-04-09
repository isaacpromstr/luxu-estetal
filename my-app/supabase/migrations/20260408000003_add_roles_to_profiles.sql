-- Update profiles table with roles and status
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        CREATE TYPE user_role AS ENUM ('admin', 'agent', 'broker', 'repairman', 'viewer');
    END IF;
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_status') THEN
        CREATE TYPE user_status AS ENUM ('active', 'suspended');
    END IF;
END $$;

ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role user_role DEFAULT 'viewer',
ADD COLUMN IF NOT EXISTS status user_status DEFAULT 'active',
ADD COLUMN IF NOT EXISTS total_sales NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS properties_sold INTEGER DEFAULT 0;

-- Update RLS policies for profiles to allow admins to see all profiles
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
CREATE POLICY "Profiles are viewable by everyone." ON public.profiles
  FOR SELECT USING (true);

-- Only owner (Isaac) and admins can update roles, but admins can only change agents to viewers
-- Owner check: isaac.jz2007@gmail.com
-- For simplicity in RLS, we'll check role and email

CREATE OR REPLACE FUNCTION is_owner() 
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (SELECT email FROM auth.users WHERE id = auth.uid()) = 'isaac.jz2007@gmail.com';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION is_admin() 
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update policy for profile updates (including role changes)
DROP POLICY IF EXISTS "Users can update own profile." ON public.profiles;

-- Users can update their own profile (excluding role and status if not admin/owner)
CREATE POLICY "Users can update own basic profile info." ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id AND 
    (CASE WHEN NOT (is_owner() OR is_admin()) THEN 
      (role = (SELECT role FROM public.profiles WHERE id = auth.uid()) AND 
       status = (SELECT status FROM public.profiles WHERE id = auth.uid()))
     ELSE TRUE END)
  );

-- Owner can update anything
CREATE POLICY "Owner can update everything." ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (is_owner());

-- Admins can update roles (restricted: agent to viewer only)
-- This logic might be better handled in the application layer or a more complex RLS/Trigger
-- For now, let's allow admins to update and we'll enforce the logic in the UI/API
CREATE POLICY "Admins can update profiles." ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (is_admin());
