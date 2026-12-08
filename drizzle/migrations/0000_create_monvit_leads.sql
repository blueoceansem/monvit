CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  profile TEXT NOT NULL CHECK (profile IN ('consultancy', 'company')),
  organization_count INTEGER CHECK (organization_count IS NULL OR organization_count >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.leads TO anon;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit leads"
ON public.leads
FOR INSERT
TO anon
WITH CHECK (
  char_length(name) BETWEEN 2 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(phone) BETWEEN 8 AND 20
  AND profile IN ('consultancy', 'company')
  AND (organization_count IS NULL OR organization_count BETWEEN 0 AND 100000)
);