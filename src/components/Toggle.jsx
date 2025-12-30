"use client";
import React, { useState } from "react";

const Toggle = () => {
  const [show, setShow] = useState(true);
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-8 border-2 border-gray-400 rounded-md">
          <h1 className="bg-gray-200 text-black text-center font-semibold px-6 py-2 rounded-md">
            Toggle
          </h1>
          <div className="mt-4">
            {show && <h3 className="text-center font-extrabold">Hello Jeet</h3>}
          </div>
          <div className="mt-4">
            <button onClick={()=>setShow(!show)} className="w-full bg-gray-200 text-black font-semibold py-2 rounded-md hover:bg-gray-400 transition duration-300">
              {show?"Hide":"Show"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Toggle;
