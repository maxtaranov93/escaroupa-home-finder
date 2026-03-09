
-- Create videos table for Noticiário
CREATE TABLE public.videos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  youtube_url TEXT NOT NULL,
  title TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

-- Anyone can view videos (public page)
CREATE POLICY "Anyone can view videos"
ON public.videos
FOR SELECT
TO anon, authenticated
USING (true);

-- Only authenticated users can insert
CREATE POLICY "Authenticated users can insert videos"
ON public.videos
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Only authenticated users can delete
CREATE POLICY "Authenticated users can delete videos"
ON public.videos
FOR DELETE
TO authenticated
USING (true);
