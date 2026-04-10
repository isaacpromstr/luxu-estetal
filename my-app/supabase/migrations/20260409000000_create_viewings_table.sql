-- Create viewings table for property tours
CREATE TABLE IF NOT EXISTS public.viewings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.viewings ENABLE ROW LEVEL SECURITY;

-- Policies for viewings
-- Users can view their own scheduled visits
DROP POLICY IF EXISTS "Users can view their own viewings" ON public.viewings;
CREATE POLICY "Users can view their own viewings"
ON public.viewings
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Users can schedule their own visits
DROP POLICY IF EXISTS "Users can insert their own viewings" ON public.viewings;
CREATE POLICY "Users can insert their own viewings"
ON public.viewings
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can cancel/update their own visits (status only)
DROP POLICY IF EXISTS "Users can update their own viewings" ON public.viewings;
CREATE POLICY "Users can update their own viewings"
ON public.viewings
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Users can delete their own visits if needed
DROP POLICY IF EXISTS "Users can delete their own viewings" ON public.viewings;
CREATE POLICY "Users can delete their own viewings"
ON public.viewings
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_viewings_updated_at
    BEFORE UPDATE ON public.viewings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
