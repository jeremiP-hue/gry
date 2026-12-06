import { useState } from 'react'
import { wyslijWiadomosc } from './src/komunikacja.js'

export default function StronaGlowna() {
  // Zamiast null możesz wpisać <h1>Moja gra</h1>.
  return null
}

export function PrzykladWiadomosci() {
  // Zmień ten tekst, żeby wysłać własną wiadomość.
  const mojaWiadomosc = 'Cześć!'

  // Kiedy zmienisz tekst przez ustawTekstPodPrzyciskiem, React pokaże go na stronie.
  const [tekstPodPrzyciskiem, ustawTekstPodPrzyciskiem] = useState('')
  const [czyWysylam, ustawWysylanie] = useState(false)

  async function poKliknieciu() {
    ustawWysylanie(true)
    try {
      const odpowiedz = await wyslijWiadomosc(mojaWiadomosc)
      ustawTekstPodPrzyciskiem(odpowiedz)
    } catch (blad) {
      ustawTekstPodPrzyciskiem(blad.message)
    } finally {
      ustawWysylanie(false)
    }
  }

  return (
    <main>
      <button type="button" onClick={poKliknieciu} disabled={czyWysylam}>
        Wyślij wiadomość
      </button>
      <p role="status">{tekstPodPrzyciskiem}</p>
    </main>
  )
}
