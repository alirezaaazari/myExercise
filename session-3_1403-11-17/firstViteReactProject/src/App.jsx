import { useState } from "react";

function App() {
  const [count, setCount] = useState(0)


  let s=[بهار,تابستان,پاییز,زمستان];
  return (
    <>
    <div>
      <span onClick={()=>{count-1}}>-</span>
      <span>{s[count]}</span>
      <span onClick={()=>{setCount(count+1)}}>+</span>
    </div>
    </>
  )
}

export default App