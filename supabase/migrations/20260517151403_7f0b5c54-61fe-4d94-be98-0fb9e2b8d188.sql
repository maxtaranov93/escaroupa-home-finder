ALTER TABLE public.videos ADD COLUMN IF NOT EXISTS sort_order integer;

-- Backfill: most recent gets lowest sort_order (top)
WITH ordered AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at DESC) AS rn
  FROM public.videos
)
UPDATE public.videos v SET sort_order = o.rn FROM ordered o WHERE v.id = o.id;

ALTER TABLE public.videos ALTER COLUMN sort_order SET DEFAULT 0;
ALTER TABLE public.videos ALTER COLUMN sort_order SET NOT NULL;
CREATE INDEX IF NOT EXISTS idx_videos_sort_order ON public.videos(sort_order);