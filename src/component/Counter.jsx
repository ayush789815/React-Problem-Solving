import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const reset = () => {
    setCount(0);
  };
  return (
    <div className="p-4">
      <h1 className="">Counter:{count}</h1>
      <button
        className="ml-2 bg-blue-500 text-white p-2 rounded"
        onClick={increment}
      >
        increment
      </button>
      <button
        className="ml-2 bg-blue-500 text-white p-2 rounded"
        onClick={decrement}
      >
        Decrement
      </button>
      <button
        className="ml-2 bg-green-500 text-white p-2 rounded"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
