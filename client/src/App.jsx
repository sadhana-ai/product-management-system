import { useState } from 'react'
import './App.css'
import { Sample1 } from './components/Sample1.jsx'
import { CafeMenu } from './components/CafeMenu.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Sample1/>
      <CafeMenu/>
    </>
  )
}

export default App
