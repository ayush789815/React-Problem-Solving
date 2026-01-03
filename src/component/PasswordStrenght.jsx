import React, { useState } from "react";

function PasswordStrenght() {
  const [password, setPassword] = useState("");
  const [strenght, setStrenght] = useState();
  console.log(password);

  const checkStrenght = () => {
    if (password === "") {
      return "Weak Password";
    }

    const hasLowercase = password
      .split("")
      .some((ch) => ch >= "a" && ch <= "z");

    const hasUppercase = password
      .split("")
      .some((ch) => ch >= "A" && ch <= "Z");

    const hasNumber = password
      .split("")
      .some((ch) => ch >= "0" && ch <= "9");

    const hasSpecialChar = password
      .split("")
      .some(
        (ch) =>
          !(ch >= "a" && ch <= "z") &&
          !(ch >= "A" && ch <= "Z") &&
          !(ch >= "0" && ch <= "9")
      );

    const hasLength = password.length >= 8;

    // ✅ Level 3: All 5 conditions
    if (
      hasLength &&
      hasLowercase &&
      hasUppercase &&
      hasNumber &&
      hasSpecialChar
    ) {
      return "Level 3";
    }

    // ✅ Level 2: Any 3 (NO special character required)
    const level2Count = [
      hasLength,
      hasLowercase,
      hasUppercase,
      hasNumber,
    ].filter(Boolean).length;

    if (level2Count >= 3) {
      return "Level 2";
    }

    // ✅ Level 1
    return "Level 1";
  };

  const handleCheckStrenght = () => {
    setStrenght(checkStrenght(password));
  };

  console.log(strenght);

  return (
    <div>
      <h2>Password Strength Checker</h2>

      <input
        type="password"
        placeholder="Enter your password"
        className="outline rounded-2xl p-3"
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />

      <button
        className="bg-blue-500 text-white p-3 rounded-2xl ml-3"
        onClick={handleCheckStrenght}
      >
        Check Strength
      </button>

      <h1>Strenght: {strenght}</h1>
    </div>
  );
}

export default PasswordStrenght;
