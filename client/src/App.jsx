import { useState } from 'react'
import './App.css'
import { Apps } from './components/sample1.jsx'
import { CafeMenu } from './components/Cafemenu.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Apps/>
     <CafeMenu/>
    </>
  )
}

export default App
