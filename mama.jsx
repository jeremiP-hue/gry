import { useState } from 'react'
import { wyslijWiadomosc } from './src/komunikacja.js'

export default function Mein() {
    const [tekstPodPrzyciskiem, ustawTekstPodPrzyciskiem] = useState('')
    const [czyWysylam, ustawWysylanie] = useState(false)
    const [gra, ustawGre] = useState("brzdęk")
    const [wygrany, ustawWygranego] = useState("Jeremi")

    async function poKliknieciu() {
        // Serwer przyjmuje tekst. Tutaj składamy zdanie z obu wybranych opcji.
        const wiadomosc = `Gra: ${gra}. Wygrany: ${wygrany}.`
        ustawWysylanie(true)
        try {
            const odpowiedz = await wyslijWiadomosc(wiadomosc)
            ustawTekstPodPrzyciskiem(odpowiedz)
        } catch (blad) {
            ustawTekstPodPrzyciskiem(blad.message)
        } finally {
            ustawWysylanie(false)
        }
    }

    return (
        <main>
            <h1>Kto dziś wygrał i w jakiej grze?</h1>
            <button type="button" onClick={poKliknieciu} disabled={czyWysylam}>
                {czyWysylam ? 'Wysyłanie…' : 'Wyślij wiadomość'}
            </button>
            <div>
                <label htmlFor="gra">Gra</label>
                <select id="gra" value={gra} onChange={e => ustawGre(e.target.value)}>
                    <option>brzdęk</option>
                    <option>obleśne rozdanie</option>
                    <option>sushi go</option>
                    <option>warmsy</option>
                    <option>7 cudów świata</option>
                </select>

                <p>Wybrana gra: {gra}</p>
            </div>
            <label htmlFor="wygrany">Kto wygrał?</label>
            <select id="wygrany" value={wygrany} onChange={e => ustawWygranego(e.target.value)}>
                <option>Jeremi</option>
                <option>Cyryl</option>
                <option>Mama</option>
                <option>Tata</option>
            </select>

            <p role="status">{tekstPodPrzyciskiem}</p>
        </main>
    )
}
