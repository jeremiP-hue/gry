import express from 'express'

const app = express()
app.disable('x-powered-by')
app.use('/api', express.json())

// Gdy ktoś wyśle wiadomość na ten adres, Express wywoła funkcję poniżej.
app.post('/api/wiadomosci', odpowiedzNaWiadomosc)

function odpowiedzNaWiadomosc(zapytanie, odpowiedz) {
  const tresc = zapytanie.body?.tresc
  if (typeof tresc !== 'string' || tresc.trim() === '') {
    return odpowiedz.status(400).json({ blad: 'Podaj treść wiadomości.' })
  }

  const tekstOdpowiedzi = 'Odebrano: ' + tresc.trim()
  odpowiedz.json({ odpowiedz: tekstOdpowiedzi })
}

export default app
