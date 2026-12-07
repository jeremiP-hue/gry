export async function zapytajSupabase(sciezka, opcje = {}) {
  const adres = process.env.SUPABASE_URL
  const klucz = process.env.SUPABASE_PUBLISHABLE_KEY
  const kluczZapisu = process.env.WYNIKI_KLUCZ_ZAPISU
  if (!adres || !klucz || !kluczZapisu) {
    throw new Error('Brakuje ustawien Supabase.')
  }

  const odpowiedz = await fetch(adres + '/rest/v1/' + sciezka, {
    ...opcje,
    headers: {
      apikey: klucz,
      'x-wyniki-klucz': kluczZapisu,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    signal: AbortSignal.timeout(10000),
  })
  if (!odpowiedz.ok) throw new Error('Blad REST API Supabase.')
  return odpowiedz
}
