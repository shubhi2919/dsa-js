import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./styles.css";

function TogglePassword() {
  const [isPassword, setIsPassword] = useState(false); // State to track if the password is visible or hidden
  return (
    <div className="container">
      <h1 className="title">Toggle Password</h1>
      <div className="password-wrapper">
        <input
          type={isPassword?"text":"password"} // Toggle between text and password input types
          id="password"
          placeholder="Enter password"
          className="password-input"
          data-testid="password-input"
        />
        <span
          className="icon"
          data-testid="toggle-icon"
          onClick={ // Toggle the visibility of the password
            (() => {
              setIsPassword(!isPassword)
            })
          }
        >
          {isPassword ? <Eye size={18} /> : <EyeOff size={18} />} 
          {/* // Use Eye icon for visible password and EyeOff for hidden password */}
         
        </span>
      </div>
      <span className="visibility-label" data-testid="visibility-label">
        {isPassword ? "Password Visible" :" Password Hidden"} 
      </span>
    </div>
  );
}

export default TogglePassword;
