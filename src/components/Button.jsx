import React from "react";

const Button = ({ title, onclick, record_id }) => {
  return (
    <button
      onClick={() => onclick(record_id)}
      className="bg-green-700 text-white  rounded-lg p-2 px-4 hover:text-white hover:bg-black  transition-colors duration-600 ease-in-out"
    >
      {title}
    </button>
  );
};

export default Button;
