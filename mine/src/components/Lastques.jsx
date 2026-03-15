import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Lastques = ({score}) => {
    // const [scoredef, setScoredef] = useState("");
    let value = ""
    if(score==6)
    {
        // setScoredef()
        value = "Love Youuu maaaaaaaaaaa😍"
    }
    else if(score==5)
    {
        // setScoredef("")
        value = "Love Youuu Thangoooo😘"
    }
    else if(score==4)
    {
        // setScoredef("")
        value = "Love Youuu 😑"
    }
    else if(score==3)
    {
        // setScoredef("")
        value="Chiiii..3 answer dhan right 😠😡🤬"
    }
    else if(score==2)
    {
        // setScoredef("")
        value="Chiiii..2 answer dhan right 😡"
    }
    else if(score==1)
    {
        // setScoredef("")
        value="Chiiii..1 answer dhan right 🤬"
    }
    else
    {
        // setScoredef("")
        value="Chiiii...Aala paarungalen 🤬🤬🤬"
    }

     const navigator = useNavigate()

     const HandleResult = ()=>
     {
        navigator('/result')
     }

  return (
    <div className=' flex items-center justify-center min-h-screen '>
        <div >
        <p className='font-bold text-yellow-500'>You Correctly answer for {score} questions </p>
        {/* <p>{scoredef}</p> */}
        <p className='font-bold text-yellow-500 my-5'>{value}</p>
        <button onClick={HandleResult} className='bg-pink-500 px-5 py-1 text-white font-bold rounded'>Click here</button>
    </div>
    </div>
  )
}

export default Lastques