import React, { useState } from "react";

function ChipsInput() {
  const [chips, setChips] = useState([]);
  const [inputVal, setInputVal] = useState("");

  const handleChange = (e) => {
    setInputVal(e.target.value);
  };

  const keyDownHandler = (e) => {
    if (e.key === "Enter" && inputVal.trim() !== "") {
      setChips((prev) => [...prev, inputVal.trim()]);
      setInputVal("");
    }
  };

  const deleteChip = (index) => {
    setChips((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-4 text-gray-800">
          Chips Input Component
        </h1>

        <input
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          placeholder="Type and press Enter..."
          onChange={handleChange}
          onKeyDown={keyDownHandler}
          value={inputVal}
        />

        <div className="flex flex-wrap gap-3 mt-4">
          {chips.map((chip, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full shadow-sm hover:bg-blue-200 transition"
            >
              <span className="text-sm font-medium">{chip}</span>
              <button
                onClick={() => deleteChip(index)}
                className="text-blue-600 hover:text-red-500 font-bold transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChipsInput;
