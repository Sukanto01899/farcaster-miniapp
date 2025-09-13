import React from "react";

const QuizBoard = () => {
  return (
    <div className="">
      <div className="bg-indigo-200/20 backdrop-blur-md p-2 rounded-md mb-2">
        <h1 className="text-lg font-bold">What is monad block time?</h1>
      </div>

      <div className="bg-indigo-200/20 backdrop-blur-md p-2 rounded-md flex flex-col gap-2">
        <p className="backdrop-blur-md p-2 rounded-md cursor-pointer text-sm font-semibold">
          1 sec
        </p>
        <p className="backdrop-blur-md p-2 rounded-md cursor-pointer text-sm font-semibold">
          1 sec
        </p>
        <p className="backdrop-blur-md p-2 rounded-md cursor-pointer text-sm font-semibold">
          1 sec
        </p>
        <p className="backdrop-blur-md p-2 rounded-md cursor-pointer text-sm font-semibold">
          1 sec
        </p>
      </div>

      <div className=" mt-6">
        <button className="bg-indigo-600 p-2 w-full rounded-md hover:shadow-sm">
          Submit
        </button>
      </div>
    </div>
  );
};

export default QuizBoard;
