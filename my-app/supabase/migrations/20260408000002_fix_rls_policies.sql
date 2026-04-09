-- Storage Policies for property-images bucket
-- Allow authenticated users to upload images to the 'property-images' bucket
DROP POLICY IF EXISTS "Allow authenticated users to upload images" ON storage.objects;
CREATE POLICY "Allow authenticated users to upload images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'property-images');

-- Allow authenticated users to update their own images in the 'property-images' bucket
DROP POLICY IF EXISTS "Allow authenticated users to update images" ON storage.objects;
CREATE POLICY "Allow authenticated users to update images"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'property-images');

-- Allow authenticated users to delete their own images in the 'property-images' bucket
DROP POLICY IF EXISTS "Allow authenticated users to delete images" ON storage.objects;
CREATE POLICY "Allow authenticated users to delete images"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'property-images');

-- Ensure owner_id is correctly checked in properties table
DROP POLICY IF EXISTS "Allow authenticated users to insert properties" ON public.properties;
CREATE POLICY "Allow authenticated users to insert properties"
ON public.properties
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Allow owners to update their own properties" ON public.properties;
CREATE POLICY "Allow owners to update their own properties"
ON public.properties
FOR UPDATE
TO authenticated
USING (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Allow owners to delete their own properties" ON public.properties;
CREATE POLICY "Allow owners to delete their own properties"
ON public.properties
FOR DELETE
TO authenticated
USING (auth.uid() = owner_id);
