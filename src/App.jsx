import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Fahri Portofolio</h1>
      <p>Selamat datang di website saya!</p>
      <p>Ini adalah project Vite + React pertama saya.</p>
    </div>
  );
}

export default App
