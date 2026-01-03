import React, { useEffect, useState } from 'react'

function Autosave() {

     const [data, setData] = useState(()=>{
        return localStorage.getItem("autosaveData") || ""
     })
     const handleChange = (e)=>{
        setData(e.target.value)
     }
     useEffect(()=>{
        localStorage.setItem("autosaveData", data)
     },[data])
     
  return (
    <div>
      <h1 className='text-3xl font-bold mb-10'>Autosave Component</h1>
      <input  type='text' placeholder='Enter Anything' className='p-2 border rounded-2xl' onChange={handleChange} value={data}/>
      <button className='p-2 border-2 px-10 rounded-2xl' onClick={()=>setData("")}>X</button>
    </div>
  )
}

export default Autosave
