import { useState } from 'react'
import PrzyciskWiadomosci from './src/PrzyciskWiadomosci.jsx'

export default function Mein() {
  // React pamięta, co teraz jest wybrane na obu listach.
  const [gra, ustawGre] = useState('brzdęk')
  const [wygrany, ustawWygranego] = useState('Jeremi')
  const wiadomosc = `Gra: ${gra}. Wygrany: ${wygrany}.`

  return (
    <main>
      <h1>Kto dziś wygrał i w jakiej grze?</h1>

      <label htmlFor="gra">Gra</label>
      <select id="gra" value={gra} onChange={e => ustawGre(e.target.value)}>
        <option>brzdęk</option>
        <option>obleśne rozdanie</option>
        <option>sushi go</option>
        <option>warmsy</option>
        <option>7 cudów świata</option>
      </select>
      <p>Wybrana gra: {gra}</p>

      <label htmlFor="wygrany">Kto wygrał?</label>
      <select id="wygrany" value={wygrany} onChange={e => ustawWygranego(e.target.value)}>
        <option>Jeremi</option>
        <option>Cyryl</option>
        <option>Mama</option>
        <option>Tata</option>
      </select>

      <PrzyciskWiadomosci tresc={wiadomosc} napis="Wyślij wiadomość" />
    </main>
  )
}
