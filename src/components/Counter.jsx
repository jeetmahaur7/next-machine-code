"use client";
import React, { useState } from "react";

const Counter = () => {
  const [num, setNum] = useState(0);
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-10 border-2 border-gray-400 rounded-md">
          <h1 className="text-center text-lg font-bold">Count : {num}</h1>
          <div className="mt-4 space-x-2">
            <button
              onClick={() => setNum(num + 1)}
              className="bg-cyan-700 text-white px-2 py-2 rounded-md hover:bg-cyan-800 transition duration-300"
            >
              Increment
            </button>
            <button
              onClick={() => (num > 0 ? setNum(num - 1) : "")}
              className="bg-cyan-700 text-white px-2 py-2 rounded-md hover:bg-cyan-800 transition duration-300"
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Counter;
