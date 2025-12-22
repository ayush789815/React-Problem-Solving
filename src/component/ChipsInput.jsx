    import React, { useState } from "react";
    function ChipsInput() {
        const [data, setData] = useState([]);
        const [inputValue , setInputValue] = useState("");
        const handleChange = (e) => {
            setInputValue(e.target.value);
        }
    const keyDownHandler = (e) => {
        if(e.key === "Enter" && e.target.value.trim() !== ""){
            setData([...data, e.target.value.trim()])
            console.log(data);
            setInputValue("");
            e.target.value = "";

        }
        

    }
    return (
        <div className="flex flex-col items-center pt-10">
        <h1 className="bg-green-500 p-4 rounded-xl">Chips Input Component</h1>
        <input type="text" 
        placeholder="hello from chipInput"
        className="border rounded-full p-2 mt-10"
        onChange={handleChange}
        onKeyDown={keyDownHandler}
        />
        <div className="flex gap-4 mt-10 flex-wrap">
            {data.map((chip, index) => (
            <div key={index} className="flex  gap-4 bg-blue-500 text-white px-4 py-2 rounded-full">
                {chip}
                <button
                onClick={() => {
                    setData(data.filter((_, i) => i !== index));
                    }}
                    className="text-red-500 px-2"
                >
                    x
                </button>
            </div>
            ))}
        </div>
        </div>
    );
    }

    export default ChipsInput;
