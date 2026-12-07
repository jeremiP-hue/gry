GRANT SELECT ON public.wyniki_gier TO anon;
CREATE POLICY odczyt_wynikow_przez_backend ON public.wyniki_gier
  FOR SELECT TO anon
  USING (
    encode(sha256(convert_to(
      current_setting('request.headers', true)::jsonb ->> 'x-wyniki-klucz', 'UTF8'
    )), 'hex') = '7e2be61f895057c22180d0cd11552e7385022798d8a6c0adbbcca1a8d65e1519'
  );
