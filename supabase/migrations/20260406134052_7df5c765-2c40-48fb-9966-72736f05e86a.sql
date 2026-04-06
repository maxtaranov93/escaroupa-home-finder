CREATE POLICY "Authenticated users can update videos"
ON public.videos
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);