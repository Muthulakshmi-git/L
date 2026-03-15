import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  // Navigator
  const navigator = useNavigate();

  const navigateQuiz = () => {
    navigator("/quiz");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-300">
      <div className="bg-pink-500 mx-10 px-20 py-20 text-white   font-bold rounded-3xl flex flex-col gap-10">
        <h1>Hi Babyyyy....</h1>
        <p>
          I am really thankful for all the love and support you give me. Your
          presence always makes me happy and peaceful. I truly want to spend my
          whole life with you because you are very special to me. When you are
          by my side, I feel strong enough to face any problem in life. 💛
        </p>
        <p>Thangoooo.... Touch the yellow button</p>
        <button
          onClick={navigateQuiz}
          className="text-pink-700 bg-yellow-400 rounded-full w-20 h-7 px-5  float-animation"
        >😘</button>
      </div>
    </div>
  );
};

export default Home;
