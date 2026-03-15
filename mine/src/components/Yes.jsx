// import React from "react";


// const Yes = () => {
//   const hearts = Array.from({ length: 20 });
//   return (
//     <div className="bg-yellow-400">
//       <h1>
//         Always stay with me. I promise I will take good care of you and support
//         you in everything. Your presence makes me really happy and you mean so
//         much to me. I am lucky to have you in my life. Thank you for being my
//         Valentine. I love youuuu thangoooooo 💛
//       </h1>
//     </div>
//   );
// };

// export default Yes;


import React from "react";


const Yes = () => {

  const hearts = Array.from({ length: 20 });

  return (
    <div className="page">

      {/* Floating hearts */}
      <div className="heart-container">
        {hearts.map((_, index) => (
          <span
            key={index}
            className="heart"
            style={{
              left: Math.random() * 100 + "vw",
              animationDuration: 4 + Math.random() * 4 + "s",
              fontSize: 20 + Math.random() * 20 + "px"
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Your message */}
      <div className="content">
        <h1>
          Always stay with me. I promise I will take good care of you and
          support you in everything. Your presence makes me really happy and
          you mean so much to me. I am lucky to have you in my life. Thank you
          for being my Valentine. I love youuuu thangoooooo 💛😘💕🥰😍
        </h1>
      </div>

    </div>
  );
};

export default Yes;