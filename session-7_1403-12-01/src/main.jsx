import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import One from './pages/one/One.jsx'
import Two from './pages/two/Two.jsx'
import Phones from './pages/phones/Phones.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <Routes>
      <Route path='/one' element={<One />} />
      <Route path='/two' element={<Two />} />
      <Route path='/phones' element={<Phones />} />
    </Routes>
    </BrowserRouter>
  ,
)
