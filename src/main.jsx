import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Mein from '../mama.jsx'
import PrzyciskWiadomosci from './PrzyciskWiadomosci.jsx'
import './styles.css'

// Dopisek ?przyklad w adresie otwiera stronę z przyciskiem.
const parametryAdresu = new URLSearchParams(window.location.search)
let strona = <Mein />
if (parametryAdresu.has('przyklad')) {
  strona = (
    <main>
      <PrzyciskWiadomosci tresc="Cześć!" napis="Wyślij wiadomość testową" />
    </main>
  )
}

const kontener = document.getElementById('root')
createRoot(kontener).render(
  <StrictMode>
    {strona}
  </StrictMode>
)
