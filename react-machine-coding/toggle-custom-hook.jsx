import { useState } from 'react';
// ✅ Complete the custom hook below

function useToggle(initialValue = false) {
  // your code here
  const [toggle, setToggle] = useState(initialValue);
  const val = () => {
    return setToggle(!toggle)
  }
  return [toggle,val]
}

export default function App() {
  // ✅ Use the custom hook inside this component
  const [isOn, toggle] = useToggle(false);

  return (
    /* your toggle function for the onClick method */
    <button data-testid="toggle-button" onClick={toggle}>
      {/* Render "ON" or "OFF" based on state */
      isOn?"ON":"OFF"
      }
    </button>
  );
}
