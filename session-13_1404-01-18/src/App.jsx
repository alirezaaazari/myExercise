import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dialog from '@mui/material/Dialog';
import { ToastContainer, toast } from 'react-toastify';
import TodoCard from './components/todoCard/TodoCard';

function App() {
  const categoryRef = useRef(null);
  const titleRef = useRef(null);
  const dateRef = useRef(null);

  const [todos, setToDos] = useState([]);

  useEffect(() => {
    let data = localStorage.getItem('todos');
    if(data === null){
      localStorage.setItem('todos', '[]');
    }else{
      setToDos(JSON.parse(data));
    }
  }, [])

  const [isAddDialogOpen,setIsAddDialogOpen ] = useState(false);
  const categories = ['friends', 'personal' ,'family' , 'occupation '];
  
  const save = () => {
    let title = titleRef.current.value.trim();
    let category = categoryRef.current.value.trim();
    let date = dateRef.current.value.trim();

    if(title.length === 0 || category.length === 0 || date.length == 0){
      toast.warn('Please fill the fields');
      return;
    }

    let newTodo = {
      title: title,
      category: category,
      date: date,
      isDone: false
    }

    let newList = [...todos, newTodo];

    setToDos(newList);
    localStorage.setItem('todos', JSON.stringify(newList));
    setIsAddDialogOpen(false);
    toast.success('new TODO added');
  }

  const toggle = (todoIndex) => {
    let data = [...todos];
    data[todoIndex].isDone = !data[todoIndex].isDone;
    setToDos(data);
    localStorage.setItem('todos', JSON.stringify(data));
    toast.success('todo toggled');
  }

  return (
    <>
     <button className='fixed left-4 top bottom-4 px-3 pb-2 pt-0 rounded-full cursor-pointer text-4xl font-bold hover:scale-125 bg-blue-600 text-white' onClick={()=>{setIsAddDialogOpen(true)}}>+</button>
     <div>
      {
        todos.map((item, index) => {
          return (
            <TodoCard data={item} onToggle={toggle} index={index} key={index} />
          )
        })
      }
     </div>
     <Dialog  onClose={()=>setIsAddDialogOpen(false)} open={isAddDialogOpen} fullWidth='lg  '>
      <div className='flex flex-col items-center gap-4 p-4'>
       <label htmlFor="" className='font-bold text-xl'>category</label>
       <select ref={categoryRef} className='w-1/2 p-2 bg-slate-200 border border-slate-400 rounded-md focus:outline-none'>
       {
        categories.map((item , index)=>{
          return(
            <option key={index}  value={item}>{item}</option>
          )
        })
       }
       </select>
       <label htmlFor="" className='font-bold text-xl'>title</label>
       <input type="text" className='w-1/2 p-2 bg-slate-200 border border-slate-400 rounded-md focus:outline-none'  ref={titleRef} />
       <label htmlFor="" className='font-bold text-xl'>date</label>
       <input type="datetime-local" className='w-1/2 p-2 bg-slate-200 border border-slate-400 rounded-md focus:outline-none'  ref={dateRef}/>
       <div className='flex items-center justify-between self-stretch'>
       <button className='bg-green-700 text-white cursor-pointer w-1/4 py-4 rounded-md' onClick={save} >add</button>
       <button className='bg-red-700 text-white  cursor-pointer w-1/4 px-6 py-4 rounded-md' onClick={() => {setIsAddDialogOpen(false)}}>cancel</button>
       </div>
      </div>
    </Dialog>
    <ToastContainer 
    position="bottom-left"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    // transition={Bounce} 
    />
    </>
  )
}

export default App
