import express from 'express'
import { zapytajSupabase } from '../server/supabase.js'

const app = express()
app.disable('x-powered-by')
app.use('/api', express.json())

// Adres żądania decyduje, którą funkcję wywoła Express.
app.post('/api/wiadomosci', odpowiedzNaWiadomosc)
app.post('/api/wyniki', odbierzWynik)
app.get('/api/wyniki', odczytajWyniki)

async function odczytajWyniki(zapytanie, odpowiedz) {
  odpowiedz.set('Cache-Control', 'no-store')
  try {
    const wynik = await zapytajSupabase('wyniki_gier?select=id,gra,wygrany&order=id.desc&limit=100')
    odpowiedz.json(await wynik.json())
  } catch (blad) {
    console.error('Błąd odczytu wyników', blad.code || blad.name)
    odpowiedz.status(503).json({ blad: 'Nie udało się pobrać wyników.' })
  }
}

async function odbierzWynik(zapytanie, odpowiedz) {
  const { gra, imie } = zapytanie.body ?? {}
  if (typeof gra !== 'string' || gra.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj nazwę gry.' })
  }
  if (typeof imie !== 'string' || imie.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj imię zwycięzcy.' })
  }

  const wynik = { gra: gra.trim(), wygrany: imie.trim() }
  try {
    await zapytajSupabase('wyniki_gier', {
      method: 'POST',
      body: JSON.stringify(wynik),
    })
  } catch (blad) {
    console.error('Błąd zapisu wyniku w Supabase', blad.code || blad.name)
    return odpowiedz.status(503).json({ blad: 'Nie udało się potwierdzić zapisu wyniku w bazie.' })
  }

  odpowiedz.status(201).json({ odpowiedz: `Zapisano: Gra: ${wynik.gra}. Wygrany: ${wynik.wygrany}.` })
}

function odpowiedzNaWiadomosc(zapytanie, odpowiedz) {
  const tresc = zapytanie.body?.tresc
  if (typeof tresc !== 'string' || tresc.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj treść wiadomości.' })
  }

  const tekstOdpowiedzi = 'Odebrano: ' + tresc.trim()
  odpowiedz.json({ odpowiedz: tekstOdpowiedzi })
}

export default app
