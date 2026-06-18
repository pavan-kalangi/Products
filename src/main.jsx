import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CustomNavbar from './components/customnavbar.jsx'
import Products from './components/products.jsx'
import { CustomCarousel } from './components/customcorosules.jsx'
import { Counter } from './components/Counter.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CustomNavbar/>
    <CustomCarousel/>
    <Products/>
    <Counter/>
  </StrictMode>
)