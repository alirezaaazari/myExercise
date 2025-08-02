import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [data,setData] = useState(null);

// https://dkstatics-public.digikala.com/digikala-products/bc147db2f14c962219bbb74726bd3a5e151fbb04_1735123621.jpg
  // useEffect(() => {
  //   console.log('use effect log in on');
  // }, []);

  // cors extension url : 
  // https://chromewebstore.google.com/detail/allow-cors-access-control/lhobafahddgcelffkeicbaginigeejlf?hl=en


  useEffect(() => {
    axios.get('https://api.digikala.com/v2/product/17240156/').then((r) => {
      console.log(r.data.data);
      setData(r.data.data);
    }).catch((e) => {
      alert("یه چیزی شده" + e.status);
    });
  }, []);

  return (
    <>
        <input type="text" name="" id="" onChange={() => {console.log('changed');}} />
        <hr />
        <input type="text" name="" id="" onChange={(e) => {console.log(e.target.value);}} />
        <hr />
        <input type="password" name="" id="" onChange={(e) => {setInputValue(e.target.value)}} /> 
        <span>{inputValue + ' : ' + inputValue.length}</span>
        <br />
        {
          inputValue.length >= 8
          ?
          <button>sign up 1</button>
          :
          null
        }
        <button disabled={!(inputValue.length >= 8)}>sign up 2</button>
        <hr />
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        {/*
          data != null
          ?
          <h1>{data.product.title_fa}</h1>
          :
          null
        */}
        <h1>{data?.product?.title_fa}</h1>
        
    </>
  )
}

export default App
