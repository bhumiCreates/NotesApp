import { useState } from "react";
import { Trash2 } from 'lucide-react';




const App = () => {

  const [title, settitle] = useState('')
  const [Details, setDetails] = useState('')

  const [Task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...Task]

    copyTask.push({title,Details})

    setTask(copyTask)

    settitle('')
    setDetails('')
    
  }

  const deleteNote=(idx)=>{
    const copyTask = [...Task];
    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div className="h-screen bg-black lg:flex ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex text-amber-100 flex-col lg:w-1/2 gap-4 items-start  p-10"
      >
        <h1 className="text-3xl font-bold ">Add Notes</h1>
        <input
          type="text"
          className="px-5 h-10 outline-none w-full py-2 border rounded"
          placeholder="Enter task Heading"
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
        />
        <textarea
          type="text"
          className="px-5 h-25 outline-none w-full py-2 border rounded"
          placeholder="Enter Details"
          value={Details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        />
        <button className="bg-amber-100 active:bg-amber-200 px-5 w-full outline-none rounded py-2 text-black">
          Add Notes
        </button>
      </form>
      <div class="Card" className="lg:w-1/2 lg:border-l p-5">
      <h1 className="text-3xl font-bold ">Your Notes</h1>
      <div className="flex items-start justify-start leadin flex-wrap gap-5 h-full overflow-auto">
          {Task.map(function(elem,idx){
            return <div key={idx} className="relative h-52 p-4 w-40 bg-cover rounded-2xl bg-[url('https://i.pinimg.com/736x/a7/b2/5b/a7b25b78651c0c360a92632a1c03fef8.jpg')] bg-amber-50">
              <button onClick={()=>{
                deleteNote(idx)
              }} className="absolute top-3 right-3 active:scale-90 cursor-pointer text-amber-950 "><Trash2 size={18} strokeWidth={2.25} /></button>
              <h3 className='leading-tight text-amber-950 text-2xl font-bold'>{elem.title}</h3>
              <p className="mt-2 leading-tight font-medium text-amber-900">{elem.Details}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
