import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import * as d3 from "d3";

const data = [4, 8, 15, 16, 23, 42];

function App() {
  const [count, setCount] = useState(0)
  console.log("Max:", d3.max(data));

  return (
    <>
      <h1>Hello Pokemon fans!</h1>
      <p>Welcome to the Pokemon Wiki! Excited???</p>
    </>
  )
}

export default App
