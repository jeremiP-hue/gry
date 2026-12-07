import { useState } from 'react'
import { wyslijWiadomosc } from './src/komunikacja.js'



export default function Mein() {
    // Zmień ten tekst, żeby wysłać własną wiadomość.

    // Kiedy zmienisz tekst przez ustawTekstPodPrzyciskiem, React pokaże go na stronie.
    const [tekstPodPrzyciskiem, ustawTekstPodPrzyciskiem] = useState('')
    const [czyWysylam, ustawWysylanie] = useState(false)
    const [gra, ustawGre] = useState("brzdęk")
    const [wygrany, ustawWygranego] = useState("Jeremi")
    const [wiadomosc, ustawWiadomosc] = useState([])

    async function poKliknieciu() {
        ustawWiadomosc({ gra, wygrany })
        ustawWysylanie(true)
        try {
            const odpowiedz = await wyslijWiadomosc( { gra, wygrany })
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
                Wyślij wiadomość
            </button>
            <div>
                <select value={gra} onChange={e => ustawGre(e.target.value)}>
                    <option>brzdęk</option>
                    <option>obleśne rozdanie </option>
                    <option>sushi go</option>
                    <option>warmsy</option>
                    <option>7 cudów świata</option>
                </select>

                <p>Wybrana gra: {gra}</p>
            </div>
            <select value={wygrany} onChange={e => ustawWygranego(e.target.value)}>
                <option>Jeremi</option>
                <option>Cyryl</option>
                <option>Mama</option>
                <option>Tata</option>
            </select>

            <p role="status">{tekstPodPrzyciskiem}</p>
        </main>
    )
}
