export async function wyslijWiadomosc(tresc) {
  // fetch wysyła wiadomość na serwer. await czeka na jego odpowiedź.
  const odpowiedzSerwera = await fetch('/api/wiadomosci', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tresc }),
  })

  // Serwer przysyła JSON, na przykład { "odpowiedz": "Odebrano: Hej!" }.
  const opisBledu = `Błąd komunikacji (HTTP ${odpowiedzSerwera.status}).`
  let dane
  try {
    dane = await odpowiedzSerwera.json()
  } catch {
    throw new Error(opisBledu)
  }

  if (!odpowiedzSerwera.ok) {
    throw new Error(dane?.blad || opisBledu)
  }

  return dane.odpowiedz
}
