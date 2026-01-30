  import React from 'react'
  import { useState } from 'react'


  const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
    const handleSubmit = (e) => {
      e.preventDefault();
  const copyTask =[...task];
    copyTask.push({title,details})
    setTask(copyTask)
    
    
      setDetails('');
      setTitle('');
    }
    const deleteNote = (idx)=>{
      const copyTask =[...task];
      copyTask.splice(idx,1)
      setTask(copyTask)
    }
    return (
      <div className='min-h-screen text-white bg-black flex flex-col lg:flex-row'>
        <form onSubmit={(e) => {
          handleSubmit(e)
        }} className='flex lg:w-1/2 p-10 items-start gap-5 flex-col '>

          <h1 className='text-4xl font-bold'>Add Notes</h1>

          {/* first Input */}
          <input 
          type='text'
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(e)=>{
          setTitle(e.target.value)
          }}
          className='px-5 py-2 w-full font-medium border-2 outline-none rounded ' />

          <textarea
          type='text'
          placeholder='Enter Notes Content'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        className=' flex px-5 py-2 w-full font-medium border-2 outline-none rounded  h-32 items-start flex-row'
        />

          <button className='bg-white active:scale-95 px-5 py-2 font-medium w-full outline-none rounded  text-black'>Add Note</button>
        </form>
        <div className='lg:w-1/2 lg:border-l-2 p-10'>
          <h1 className='text-4xl font-bold'>Recent Notes</h1>
          <div className='flex flex-wrap items-start justify-start gap-5 mt-6 flex-1 overflow-y-auto no-scrollbar'>

            
            {task.map((elem,idx)=>{
              return <div key={idx} className='flex justify-between flex-col items-start relative min-h-60 w-50 rounded-2xl bg-cover text-black px-9 py-9 overflow-hidden no-scrollbar
              bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
                
          <div className='overflow-auto max-h-36 pr-1 no-scrollbar'>

            <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
            <p className='mt-2 text-sm font-medium text-gray-500'>{elem.details}</p>
            </div>
              <button onClick={()=>{
                deleteNote(idx)
              }}  className='w-full cursor-pointer active:scale-95 bg-red-500 py-1  text-xs rounded font-bold text-white'>Delete</button>
              </div>
            })}
        </div>
        </div>
      </div>
    )
  }

  export default App