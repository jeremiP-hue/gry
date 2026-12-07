import { useEffect, useState } from 'react'
import { pobierzWyniki, wyslijWynik } from './src/komunikacja.js'

export function rozdzielWyniki(wyniki) {
    const imiona = wyniki.map(wynik => wynik.wygrany)
    const gry = wyniki.map(wynik => wynik.gra)
    return { imiona, gry }
}

export default function Mein() {
    const [tekstPodPrzyciskiem, ustawTekstPodPrzyciskiem] = useState('')
    const [czyWysylam, ustawWysylanie] = useState(false)
    const [gra, ustawGre] = useState("brzdęk")
    const [wygrany, ustawWygranego] = useState("Jeremi")
    const [wyniki, ustawWyniki] = useState([])
    const [imiona, ustawImiona] = useState([])
    const [gry, ustawGry] = useState([])
    const [bladPobierania, ustawBladPobierania] = useState('')
    const [liczbaZapisow, ustawLiczbeZapisow] = useState(0)

    // Liczniki zwycięstw
    let jeremi = 0
    let cyryl = 0
    let mama = 0
    let tata = 0

    // Zliczanie zwycięstw
    imiona.forEach(imie => {
        if (imie === "Jeremi") jeremi++
        if (imie === "Cyryl") cyryl++
        if (imie === "Mama") mama++
        if (imie === "Tata") tata++
    })

    // Pobieranie wyników
    useEffect(() => {
        const kontroler = new AbortController()

        async function wczytajWyniki() {
            try {
                const dane = await pobierzWyniki(kontroler.signal)
                const podzielone = rozdzielWyniki(dane)

                ustawWyniki(dane)
                ustawImiona(podzielone.imiona)
                ustawGry(podzielone.gry)
                ustawBladPobierania('')
            } catch (blad) {
                if (!kontroler.signal.aborted) {
                    ustawBladPobierania('Nie udało się odświeżyć wyników.')
                }
            }
        }

        wczytajWyniki()
        return () => kontroler.abort()
    }, [liczbaZapisow])

    // Zapisywanie wyniku
    async function poKliknieciu() {
        ustawWysylanie(true)

        try {
            const odpowiedz = await wyslijWynik(gra, wygrany)
            ustawTekstPodPrzyciskiem(odpowiedz)
            ustawLiczbeZapisow(liczba => liczba + 1)
        } catch (blad) {
            ustawTekstPodPrzyciskiem(blad.message)
        } finally {
            ustawWysylanie(false)
        }
    }

    return (
        <main>
            <h1>Kto dziś wygrał i w jakiej grze?</h1>

            <div>
                <label htmlFor="gra">Gra</label>

                <select
                    id="gra"
                    value={gra}
                    onChange={e => ustawGre(e.target.value)}
                >
                    <option>brzdęk</option>
                    <option>obleśne rozdanie </option>
                    <option>sushi go</option>
                    <option>warmsy</option>
                    <option>7 cudów świata</option>
                </select>

                <p>Wybrana gra: {gra}</p>
            </div>

            <label htmlFor="wygrany">Kto wygrał?</label>

            <select
                id="wygrany"
                value={wygrany}
                onChange={e => ustawWygranego(e.target.value)}
            >
                <option>Jeremi</option>
                <option>Cyryl</option>
                <option>Mama</option>
                <option>Tata</option>
            </select>

            <button
                type="button"
                onClick={poKliknieciu}
                disabled={czyWysylam}
            >
                {czyWysylam ? 'Zapisywanie…' : 'Zapisz wynik'}
            </button>

            <p role="status">{tekstPodPrzyciskiem}</p>

            {/* Statystyki zwycięstw */}

            <section>
                <h2>🏆 Liczba zwycięstw</h2>

                <p>Jeremi: {jeremi}</p>
                <p>Cyryl: {cyryl}</p>
                <p>Mama: {mama}</p>
                <p>Tata: {tata}</p>

                <p>Łącznie: {imiona.length}</p>
            </section>

            {/* Historia wyników */}

            <section aria-labelledby="wyniki">
                <h2 id="wyniki">Ostatnie wyniki</h2>

                {bladPobierania && (
                    <p role="alert">{bladPobierania}</p>
                )}

                <ul>
                    {wyniki.map((wynik, numer) => (
                        <li key={wynik.id}>
                            {gry[numer]} — {imiona[numer]}
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}