import { useState } from 'react'
import { wyslijWiadomosc } from './komunikacja.js'

export default function PrzyciskWiadomosci({ tresc, napis }) {
  const [tekstPodPrzyciskiem, ustawTekstPodPrzyciskiem] = useState('')
  const [czyWysylam, ustawWysylanie] = useState(false)

  async function poKliknieciu() {
    ustawWysylanie(true)
    try {
      const odpowiedz = await wyslijWiadomosc(tresc)
      ustawTekstPodPrzyciskiem(odpowiedz)
    } catch (blad) {
      ustawTekstPodPrzyciskiem(blad.message)
    } finally {
      ustawWysylanie(false)
    }
  }

  return (
    <>
      <button type="button" onClick={poKliknieciu} disabled={czyWysylam}>
        {czyWysylam ? 'Wysyłanie…' : napis}
      </button>
      <p role="status">{tekstPodPrzyciskiem}</p>
    </>
  )
}
