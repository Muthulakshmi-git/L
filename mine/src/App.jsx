import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"

import Home from "./components/Home"
import Quiz from "./components/Quiz"
import Lastques from "./components/Lastques"
import Result from './components/Result'
import Yes from "./components/Yes"
import No from "./components/No"
import { useState } from "react"

function App() {
  
  const [score, setScore] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route  path='/home'  element={<Home/>}  ></Route>
          <Route  path='/quiz'  element={<Quiz setScore={setScore} score={score}  />}  ></Route>
          <Route  path="/lastques" element={<Lastques score={score} />}   ></Route>
          <Route  path='/result' element={<Result/>}   ></Route>
          <Route path='/yes' element={<Yes/>}   ></Route>
          <Route path='/no' element={<No/>}   ></Route>

          <Route path="*" element={<Navigate to="/home"></Navigate>}   ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
