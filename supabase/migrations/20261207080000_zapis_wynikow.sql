CREATE TABLE IF NOT EXISTS public.wyniki_gier (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  gra text NOT NULL,
  wygrany text NOT NULL
);

ALTER TABLE public.wyniki_gier ENABLE ROW LEVEL SECURITY;
GRANT INSERT (gra, wygrany) ON public.wyniki_gier TO anon;

-- Baza porównuje odcisk klucza przesłanego przez backend z zapisanym odciskiem.
CREATE POLICY zapis_wynikow_przez_backend ON public.wyniki_gier
  FOR INSERT TO anon
  WITH CHECK (
    encode(sha256(convert_to(
      current_setting('request.headers', true)::jsonb ->> 'x-wyniki-klucz', 'UTF8'
    )), 'hex') = '7e2be61f895057c22180d0cd11552e7385022798d8a6c0adbbcca1a8d65e1519'
  );
