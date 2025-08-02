import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  let inputRef = useRef(null);

  return (
    <>
      <span>one</span>
      <span>two</span>
      <span className='selected-page'>three</span>
      <hr />
      <input ref={inputRef} type="text" name="" id="" />
      <br />
      <button onClick={() => {console.log(inputRef.current.value); }}>click me</button>
    </>
  )
}

export default App
