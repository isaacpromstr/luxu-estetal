-- Add owner_id to properties table
ALTER TABLE public.properties 
ADD COLUMN IF NOT EXISTS owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Create an index on owner_id for better performance
CREATE INDEX IF NOT EXISTS idx_properties_owner_id ON public.properties(owner_id);

-- Enable RLS for owner_id checks
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to insert their own properties
CREATE POLICY "Allow authenticated users to insert properties"
ON public.properties
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = owner_id);

-- Allow owners to update their own properties
CREATE POLICY "Allow owners to update their own properties"
ON public.properties
FOR UPDATE
TO authenticated
USING (auth.uid() = owner_id);

-- Allow owners to delete their own properties
CREATE POLICY "Allow owners to delete their own properties"
ON public.properties
FOR DELETE
TO authenticated
USING (auth.uid() = owner_id);
