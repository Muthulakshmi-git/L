import React from 'react'
import { useNavigate } from 'react-router-dom'

const No = () => {

    const navigator = useNavigate();

    const HandleBack = ()=>
    {
        navigator('/result')
    }
  return (
  <>
    <div className='bg-red-500 flex flex-col  justify-center items-center min-h-screen'>
        <p className='text-white font-bold text-4xl'>Po daa Eruma *****🤬🤬</p>
          <button onClick={HandleBack} className=' mt-20 bg-white px-5 rounded-md font-bold'>Back</button>
    </div>
  
  </>
  )
}

export default No