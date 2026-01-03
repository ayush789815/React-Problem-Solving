import React, { useState } from "react";

function OddAndEven() {
  const [number, setNumber] = useState("");

  return (
    <div className="flex justify-center items-center h-screen bg-blue-200">
      <div className="bg-white p-6 rounded-xl text-center w-64">
        <h2 className="text-xl font-bold mb-4">Even or Odd</h2>

        <input
          type="text"
          placeholder="Enter number"
          className="border p-2 w-full mb-4"
          onChange={(e) => setNumber(e.target.value)}
        />

        <p className="font-medium">
          {number === ""
            ? "Please enter a number"
            : isNaN(number)
            ? "Please enter valid number"
            : number % 2 === 0
            ? "Even Number"
            : "Odd Number"}
        </p>
      </div>
    </div>
  );
}

export default OddAndEven;
