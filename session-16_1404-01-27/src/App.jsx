import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import {DB} from './database/DB'

function App() {
  const [count, setCount] = useState(0);

  const productIdInputRef = useRef(null);

  // how to download a text file using js after click
  
  const getData = () => {
    let productId = productIdInputRef.current.value.trim();
    if(productId.length == 0){
      toast.warn('لطفا کد محصول را به درستی وارد کنید');
      return;
    }
    axios.get(`https://api.digikala.com/v2/product/${productId}/`).then((r) => {
      let info = {};
      let response = r.data.data;
      info.id = parseInt(productId); // response.product.id
      info.title = response.product.title_fa;
      info.color = response.product.default_variant.color.title;
      info.price = response.product.default_variant.price.rrp_price;
      info.discountedPrice = response.product.default_variant.price.selling_price;
      info.discountPercent = response.product.default_variant.price.discount_percent;
      info.count = response.product.default_variant.price.order_limit;
      saveTextAsFile(JSON.stringify(info), `${productId}.txt`, 'text/plain');
    }).catch((e) => {
      toast.error('مشکلی در دریافت داده وجود دارد')
    })
  }

  function saveTextAsFile(textToWrite, fileNameToSaveAs, fileType) {
    let textFileAsBlob = new Blob([textToWrite], { type: fileType });
    let downloadLink = document.createElement('a');
    downloadLink.download = fileNameToSaveAs;
    downloadLink.innerHTML = 'Download File';

    if (window.webkitURL != null) {
        downloadLink.href = window.webkitURL.createObjectURL(
            textFileAsBlob
        );
    } else {
        downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
    }

    downloadLink.click();
}

  return (
    <>
      <div className='m-3 p-4 rounded-md bg-slate-200 flex items-center gap-4'>
        <input ref={productIdInputRef} className='px-6 py-4 bg-white border-none focus:outline-none flex-[1] rounded-md' type="number" name="" placeholder='کد محصول' id="" />
        <button onClick={getData} className='bg-green-600 text-white hover:bg-green-800 cursor-pointer px-6 py-4 rounded-md'>دریافت اطلاعات</button>
      </div>
      <div>
        {DB.map((item, index) => {
          return (
            <div>{item.title}</div>
          )
        })}
      </div>
      <ToastContainer
        position='bottom-right'
        rtl={true}
      />
    </>
  )
}

export default App
