import React from "react";
import { useNavigate } from "react-router-dom";

const Result = () => {

    const navigator = useNavigate()
    const HandleYes = ()=>
    {
        navigator('/yes')
    }

    const HandleNo = ()=>
    {
        navigator('/no')
    }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-pink-400 w-max px-20 py-20 rounded-lg">
        <h1 className="text-white font-bold text-xl">
          Will you be with me forever????
        </h1>
        <button
          onClick={HandleYes}
          className="text-pink-500 bg-white px-5 mt-5 rounded mr-20 valentine"
        >
          Yes
        </button>
        <button
          onClick={HandleNo}
          className="text-pink-500 bg-white px-5 mt-5 rounded"
        >
          No
        </button>
      </div>
    </div>
  );
};

export default Result;
