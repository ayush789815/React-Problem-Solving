
import React from "react";
import Counter from "./component/Counter";
import ChipsInput from "./component/ChipsInput";
import LeapYear from "./component/LeapYear";
import OddAndEven from "./component/OddAndEven";
import Autosave from "./component/Autosave";
import PasswordStrenght from "./component/PasswordStrenght";
import ProgressBar from "./component/ProgressBar";
import TabSwitcher from "./component/TabSwicher";
import RandomNumber from "./component/RandomNumber";
function App() {
  return (
    <div className=" flex justify-center items-center h-screen w-screen bg-blue-200">
      {/* <Counter /> */}
      <RandomNumber />
      {/* <ChipsInput /> */}
      {/* <LeapYear /> */}
      {/* <OddAndEven /> */}
      {/* <Autosave /> */}
      {/* <PasswordStrenght /> */}
      {/* <ProgressBar /> */}
      {/* <TabSwitcher /> */}
    </div>
  );
}

export default App;


