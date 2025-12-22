import React, { useState } from "react";

function LeapYear() {
  const [year, setYear] = useState("");

  const checkLeapYear = () => {
    if (!year) {
      console.log("Please enter a year");
      // alert("Please enter a year");
      return;
    }

    const numYear = Number(year);

    if (
      (numYear % 4 === 0 && numYear % 100 !== 0) ||
      numYear % 400 === 0

    ) {
      console.log(`${numYear} is a leap year`);
      // alert(`${numYear} is a leap year`);
    } else {
      console.log(`${numYear} is not a leap year`);
      // alert(`${numYear} is not a leap year`);
    }
  };

  return (
    <div className="w-1/4 h-1/2 bg-white rounded-lg shadow-lg flex flex-col justify-center items-center p-6">
      <h1 className="text-2xl font-bold mb-4">Leap Year Checker</h1>

      <div className="w-full">
        <label className="block mb-2 font-medium" htmlFor="year">
          Enter A Year:
        </label>

        <input
          type="number"
          id="year"
          name="year"
          className="w-full border border-blue-300 rounded-md p-2"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <button
          className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
          onClick={checkLeapYear}
        >
          Check
        </button>
        {
          year && (
            <div className="mt-4 text-center">
              {((Number(year) % 4 === 0 && Number(year) % 100 !== 0) ||
                Number(year) % 400 === 0) ? (
                <p className="text-green-600 font-semibold">{year} is a leap year.</p>
              ) : (
                <p className="text-red-600 font-semibold">{year} is not a leap year.</p>
              )}
            </div>
          )
        }
      </div>
    </div>
  );
}

export default LeapYear;
