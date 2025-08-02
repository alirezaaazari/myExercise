import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let a = 0, b = 1;

function App() {
  
  const [value,setValue ] = useState(1);
  const[sentence, setSentece] = useState(1)

  function clicked(){
    let c = a + b;
    setValue(c);
    a = b;
    b = c;
    setSentece(sentence + 1);
  }

  return (
    <>
      <button onClick={clicked}>next</button>
      <hr />
      <span>sentece : {sentence}</span>
      <hr />
      <span>value : {value}</span>

    </>
  )
}

export default App
