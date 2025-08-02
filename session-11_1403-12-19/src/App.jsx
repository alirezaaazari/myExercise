import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CommentIcon from './components/iconComponents/commentIcon/CommentIcon';
import DownloadIcon from './components/iconComponents/downloadIcon/DownloadIcon';
import DollarIcon from './components/iconComponents/dollarIcon/DollarIcon';
import ViewIcon from './components/iconComponents/viewIcon/ViewIcon';
import Download from './components/download/Download';
import Salary from './components/salary/Salary';
import { Dialog, DialogTitle } from '@mui/material';


function App() {
  const [selectedLinkIndex, setSelectedLinkIndex] = useState(0);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const links = [
    {title : 'download', icon : <DownloadIcon selected={selectedOrNot(0)} /> } , 
    {title : 'salary', icon: <DollarIcon selected={selectedOrNot(1)} />} ,
    {title : 'views', icon: <ViewIcon selected={selectedOrNot(2)} />},
    {title : 'comments', icon: <CommentIcon selected={selectedOrNot(3)} />}
  ];

  function selectedOrNot(a){
    if(selectedLinkIndex == a){
      return true;
    }else{
      return false;
    }
  }

  function getComponent(){
    if(selectedLinkIndex == 0){
      return <Download />
    }else if(selectedLinkIndex == 1){
      return <Salary />
    }
  }

  return (  
    <>
    <div className='bg-gray-200 p-2' style={{width: '20%', 'position': 'fixed', 'top': 0, 'left': 0, height: '100vw'}}>
    {
      links.map((item, index)=>{
        return(
          <div onClick={()=>{setSelectedLinkIndex(index)}} className={['cursor-pointer', 'mb-2', 'rounded', 'p-3', 'flex', 'flex-row', 'items-center', 'justify-between', 'gap-5', selectedLinkIndex== index ? 'bg-blue-700 text-white' : 'text-black hover:bg-gray-400'].join(' ')}>
            <span>{item.title}</span>
            <div className='w-[20px]'>{item.icon}</div>
          </div>
        )
      })
    }
    <button onClick={() => {setIsDialogOpen(true)}}>open the dialog</button>
    </div>
    <div style={{width: '80%', 'marginLeft': '20%'}}>
      {getComponent()}
    </div>
    <Dialog fullScreen onClose={() => {setIsDialogOpen(false)}} open={isDialogOpen}>
      <h1>hello from dialog</h1>
      
    </Dialog>
    </>
  )
}

export default App
