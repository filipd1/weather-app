import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Sport from './pages/Sport'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/sport" element={<Sport/>}/>
    </Routes>
  )
}

export default App