import express from 'express'

const app = express()
app.disable('x-powered-by')
app.use('/api', express.json())

// Adres żądania decyduje, którą funkcję wywoła Express.
app.post('/api/wiadomosci', odpowiedzNaWiadomosc)
app.post('/api/wyniki', odbierzWynik)

function odbierzWynik(zapytanie, odpowiedz) {
  const { gra, imie } = zapytanie.body ?? {}
  if (typeof gra !== 'string' || gra.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj nazwę gry.' })
  }
  if (typeof imie !== 'string' || imie.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj imię zwycięzcy.' })
  }

  odpowiedz.json({ odpowiedz: `Odebrano: Gra: ${gra.trim()}. Wygrany: ${imie.trim()}.` })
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
