import React,{useState} from 'react'

function ProgressBar() {
    const [progress, setProgress] = useState(0);
    console.log(progress);
    const IncreaseProgress =()=>{
        if(progress<100){
            setProgress(progress + 10);
    }
  }
  const DecreaseProgress =()=>{
    if(progress>0){
        setProgress(progress - 10);
    }
  }
 
  const progreStyle = ()=>{
    if (progress <= 30){
        return "bg-red-500 h-4 rounded-full transition-all duration-500"
    }
    else if (progress > 30 && progress <= 70){
        return "bg-yellow-500 h-4 rounded-full transition-all duration-500"
    }
    else{
        return "bg-green-500 h-4 rounded-full transition-all duration-500"
    }
  }
  return (
    <div>
      <h1>Progress Bar</h1>
      <div className='w-96 h-4 bg-gray-300 rounded-full'>
        <div className={`${progreStyle()}`} style={{width: `${progress}%`}}></div>
      </div>
      <button onClick={IncreaseProgress} className='mt-4 px-4 py-2 bg-blue-500 text-white rounded-full'>Increase</button>
      <button onClick={DecreaseProgress} className='mt-4 ml-2 px-4 py-2 bg-red-500 text-white rounded-full'>Decrease</button>
    </div>
  )
}

export default ProgressBar
