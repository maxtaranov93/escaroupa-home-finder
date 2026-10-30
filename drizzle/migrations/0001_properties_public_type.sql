ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS property_type text;
GRANT SELECT ON public.properties TO anon, authenticated;
CREATE POLICY "Anyone can view properties" ON public.properties FOR SELECT TO anon, authenticated USING (true);