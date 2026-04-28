import "../Projects/ToggleSwitch.css";
import { useState } from "react";
import { IoIosSwitch } from "react-icons/io";

export const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggleBtn = () => {
    setIsOn(!isOn);
  };

  return (
    <>
      <h1>
        Toggle Switch <IoIosSwitch></IoIosSwitch>
      </h1>
      <div
        className={`toggle-switch`}
        style={{ backgroundColor: `${isOn ? "green" : ""}` }}
        onClick={handleToggleBtn}
      >
        <div className={`switch ${isOn ? "on" : "off"}`}>
          <span className="switch-state">{isOn ? "ON" : "OFF"}</span>
        </div>
      </div>
    </>
  );
};
