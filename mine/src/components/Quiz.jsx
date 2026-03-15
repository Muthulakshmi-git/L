import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Quiz = ({setScore,score}) => {
  const navigator = useNavigate();
  // Questions index
  const [questionsIndex, setQuestionsIndex] = useState(0);

  // Questions
  const questions = [
    {
      question: "What is my favourite color?",
      options: ["Blue", "Red", "Pink", "Lavender"],
      answer: "Lavender",
    },
    {
      question: "What is favourite food?",
      options: ["Chicken", "Fish", "Egg", "Crab"],
      answer: "Chicken",
    },
    {
      question: "What is my fav in this?",
      options: ["Icecream", "Juice", "Cake", "Falooda"],
      answer: "Icecream",
    },
    {
      question: "Who are my favourite actor?",
      options: ["Karthick", "Ajith", "Surya", "Nobody"],
      answer: "Nobody",
    },
    {
      question: "Out of all the names you call me, which one is my favorite? ",
      options: ["Chellooo", "Thangooo", "Ammuuu", "Pondatiii"],
      answer: "Pondatiii",
    },
    {
      question: "Who is my favorite person?",
      options: ["Amma", "Appa", "Sister", "Prabha"],
      answer: "Prabha",
    },
  ];

  //    Handle Answer

  const HandleAnswer = (selectanswer) => {
    const iscorrect = selectanswer == questions[questionsIndex].answer;
    if (iscorrect) {
        setScore((prevscore)=>prevscore+1)
        console.log(score)
    }

    if (questionsIndex < questions.length - 1) {
      setQuestionsIndex((prevques) => prevques + 1);
    } else {
      navigator("/lastques");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-yellow-200 ">
      <div>
        <h1 className="text-blue-700 font-bold text-xl mb-36">
          Answer these all questions babyyy
        </h1>
        <h1 className="text-xl font-bold text-pink-700 ">
          {questionsIndex + 1}.{questions[questionsIndex].question}
        </h1>
        {questions[questionsIndex].options.map((data, index) => (
          <button
            onClick={() => {
              HandleAnswer(data);
            }}
            key={index}
            className="bg-pink-500 mr-2 px-5 py-1 my-5 rounded-full float-animation"
          >
            {data}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;
