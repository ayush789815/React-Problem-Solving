import React, { useState } from "react";

function ChipInput() {
  const [chips, setChips] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const keyDownHandler = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      setChips((prev) => [...prev, inputValue.trim()]);
      setInputValue("");
    }
  };

  const deleteChip = (index) => {
    setChips((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col items-center pt-10">
      <h1 className="bg-green-500 p-4 rounded-xl">
        Chips Input Component
      </h1>

      <input
        type="text"
        placeholder="hello from chipInput"
        className="border rounded-full p-2 mt-10"
        value={inputValue}          
        onChange={handleChange}
        onKeyDown={keyDownHandler}
      />

      <div className="flex gap-4 mt-10 flex-wrap">
        {chips.map((chip, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full"
          >
            <span>{chip}</span>
            <button
              onClick={() => deleteChip(index)}
              className="text-red-500 font-bold"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChipInput;
