import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';
import Loader from './components/loader/Loader';
import ProductCard from './components/productCard/ProductCard';

function App() {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterNumber, setSelectedFilterNumber] = useState(22);
  const [data, setData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const sortFilters = [
    {title: 'مرتبط‌ترین', number: 22},
    {title: 'پربازدیدترین', number: 4},
    {title: 'جدیدترین', number: 1},
    {title: 'ارزان‌ترین', number: 20},
    {title: 'گران‌ترین', number: 21},
  ];

  const receiveData = (page, sortNumber) => {
    if(searchQuery.length === 0){
      setData(null);
      return;
    }
    setIsLoading(true);
    axios.get(`https://api.digikala.com/v1/search/?q=${searchQuery}&sort=${sortNumber}&page=${page}`).then((r) => {
      setData(r.data.data);
    }).catch((e) => {
      alert('خطایی در دریافت اطلاعات رخ داده است');
    }).finally(() => {
      setIsLoading(false);
    })
  }

  useEffect(() => {
    const waitingTimeout = setTimeout(() => {
      receiveData(1, selectedFilterNumber);
    }, 2000)

    return () => clearTimeout(waitingTimeout)
  }, [searchQuery]);

  function changeSortingFilter(number){
    if(number == selectedFilterNumber){
      return;
    }
    setSelectedFilterNumber(number);
    setCurrentPage(1);
    receiveData(1, number);
  }

  return (
    <>
      <div className='p-5 bg-blue-700 flex items-center justify-between'>
        <input
          className='p-2 rounded bg-gray-200 min-w-1/3 focus:outline-none'
          type='text'
          placeholder='جستجو کنید...'
          onChange={e => setSearchQuery(e.target.value)}
        />
        <div className=''>
          {
            sortFilters.map((item, index) => {
              return <button onClick={() => {changeSortingFilter(item.number)}} key={index} className={['cursor-pointer', 'px-3', 'py-2', 'ms-2', 'rounded-2xl', item.number == selectedFilterNumber ? 'bg-gray-100 text-blue-700' : ' text-blue-200 hover:bg-gray-100 hover:text-blue-700'].join(' ')}>{item.title}</button>
            })
          }
        </div>
      </div>
      <div className='flex flex-row flex-wrap'>
          {
            data?.products.map((product, index) => {
              return (
                <ProductCard data={product} key={index} />
              )
            })
          }
      </div>
      {
        data !== null ? 
        <div className='flex justify-center items-center w-1/3 p-3 bg-blue-700 rounded-2xl mx-auto mb-5 gap-7'>
          <button onClick={()=>{receiveData(currentPage+1, selectedFilterNumber); setCurrentPage(currentPage+1)}} className='bg-blue-900 text-white cursor-pointer px-3 py-2 rounded-xl'>بعدی</button>
          <span className='text-white font-bold text-2xl'>{currentPage}</span>
          <button onClick={()=>{if(currentPage > 1){receiveData(currentPage-1, selectedFilterNumber); setCurrentPage(currentPage-1)}}} className='bg-blue-900 text-white cursor-pointer px-3 py-2 rounded-xl'>قبلی</button>
        </div>
        : 
        null
      }
      {
        isLoading ?
        <Loader />
        :
        null
      }
    </>
  )
}

export default App