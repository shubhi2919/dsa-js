import React, { useEffect, useState } from 'react';
import './styles.css'

function DarkModeToggle() {
  const [mode, setMode] = useState(false);

  return (
    <div className={`container ${mode?'dark-mode':'light-mode'}`}>
      <h1>Dark Mode Toggle</h1>
      <div className="toggle-container">
        <label className="switch">
          <input type="checkbox"
            checked={mode}
            onChange={(() => {
              setMode(!mode);
            })}
          />
          <span className="slider round"  // idhar onclick daal kar bhi chalte lekin run case paas ni hua tha
          ></span>
        </label>
        <span className="mode-text">{mode ?"Dark Mode":"Light Mode"}</span>
      </div>
    </div>
  );
}

export default DarkModeToggle;

// We use checked and onChange to make the checkbox a controlled component in React:

// checked={mode}: The checkbox is checked if mode is true, unchecked if false. This means the checkbox’s state is controlled by the React state variable mode.
// onChange={() => setMode(!mode)}: When the user clicks the checkbox, this function toggles the mode state between true and false.

//styel.css
// body {
//   margin: 0;
// }

// /* Light Mode */
// .light-mode {
//   background-color: #f0f0f0;
//   color: #333;
// }

// /* Dark Mode */
// .dark-mode {
//   background-color: #121212;
//   color: white;
// }

// .container {
//   text-align: center;
//   height: 100vh;
//   width: 100vw;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
// }

// h1 {
//   font-size: 32px;
//   margin-bottom: 30px;
// }

// .toggle-container {
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   gap: 20px;
// }

// .mode-text {
//   font-size: 18px;
//   font-weight: bold;
//   color: inherit;
// }

// /* Toggle switch styles */
// .switch {
//   position: relative;
//   display: inline-block;
//   width: 60px;
//   height: 34px;
// }

// .switch input {
//   opacity: 0;
//   width: 0;
//   height: 0;
// }

// .slider {
//   position: absolute;
//   cursor: pointer;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background-color: #ccc;
//   transition: 0.4s;
//   border-radius: 50px;
// }

// .slider:before {
//   position: absolute;
//   content: "";
//   height: 26px;
//   width: 26px;
//   border-radius: 50px;
//   left: 4px;
//   bottom: 4px;
//   background-color: white;
//   transition: 0.4s;
// }

// input:checked + .slider {
//   background-color: #4caf50;
// }

// input:checked + .slider:before {
//   transform: translateX(26px);
// }
