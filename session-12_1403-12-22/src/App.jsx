import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { toast } from 'react-toastify'
import { Dialog } from '@mui/material'

function App() {
 const usernameRef=useRef(null);
 const passwordRef=useRef(null);

const [isOpen, setIsOpen]=useState(false);
  function clicked1(){
    toast.warn("سلامی به شما از طریق این جا")
  }
  function checkPass() {
    const u=usernameRef.current.value;
    const p=passwordRef.current.value;
    if(u==='gholi'&&p==="1234"){
      toast.success('login');
    }else if(u===''||p===""){
      toast.warn('porkon');
    }else{
      toast.error('not login');
    }
  }
 
  return(
    <>
    <button onClick={()=>{ setIsOpen(true)}}>OpenDialog</button>
    <Dialog onClose={()=>{ setIsOpen(false)}} open={isOpen}>
          <div>
            <input className="focus:outline-none" ref={usernameRef} type="text" />
            <br />
            <input ref={passwordRef} type="password" name="" id="" />
            <br />
            <button onClick={checkPass}>login</button>
          </div>
    </Dialog>
    </>
  )
}
export default App
