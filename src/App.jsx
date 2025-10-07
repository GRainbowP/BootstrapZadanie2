import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import {Route, Routes, BrowserRouter} from 'react-router'
import Reklama from './Reklama'
import Offer from './Offer'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Offer />} />
        <Route path="/reklama" element={<Reklama />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
