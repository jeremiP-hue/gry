import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StronaGlowna, { PrzykladWiadomosci } from '../mama.jsx'
import './styles.css'

// Dopisek ?przyklad w adresie otwiera stronę z przyciskiem.
const parametryAdresu = new URLSearchParams(window.location.search)
let strona = <StronaGlowna />
if (parametryAdresu.has('przyklad')) {
  strona = <PrzykladWiadomosci />
}

const kontener = document.getElementById('root')
createRoot(kontener).render(
  <StrictMode>
    {strona}
  </StrictMode>
)
