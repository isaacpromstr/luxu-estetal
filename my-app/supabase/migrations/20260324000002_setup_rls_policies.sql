-- Enable RLS on properties table
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- Allow public read access on properties
CREATE POLICY "Allow public read access on properties"
ON public.properties
FOR SELECT
TO public
USING (true);

-- Allow public read access on property images in storage
CREATE POLICY "Allow public read access on property images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'property-images');
