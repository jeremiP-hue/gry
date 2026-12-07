export async function pobierzWyniki(signal) {
  const odpowiedz = await fetch('/api/wyniki', { signal, cache: 'no-store' })
  if (!odpowiedz.ok) throw new Error('Nie udało się pobrać wyników.')
  return odpowiedz.json()
}

export function wyslijWynik(gra, imie) {
  return wyslijDoSerwera('/api/wyniki', { gra, imie })
}

export function wyslijWiadomosc(tresc) {
  return wyslijDoSerwera('/api/wiadomosci', { tresc })
}

async function wyslijDoSerwera(adres, daneDoWyslania) {
  // fetch wysyła wiadomość na serwer. await czeka na jego odpowiedź.
  const odpowiedzSerwera = await fetch(adres, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(daneDoWyslania),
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
