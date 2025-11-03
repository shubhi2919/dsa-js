import React, { useState } from 'react';

function ProgressBar() {
    const [counter, setCounter] = useState(0);
    let [color,setColor] = useState("red")
    let bgColor = "red";
    if (counter > 70) {
        bgColor = "green";
    } else if (counter >= 40) {
        bgColor = "orange";
    }
    const outer = {
       margin:"5px",
        // width: "200px",
        height: "16px",
        overflow: "hidden",
        position:"relative",
        backgroundColor: "grey",
        borderRadius: "4px",
        
    }
    const inner = {
        // width: "40%",   
        transition: "width 0.3s",
        width: `${counter}%`,
        // width: "calc(100% - 30px)",
        height: "16px",
        backgroundColor: bgColor,
        borderRadius: "4px"
    }
    // function decrement() {
   
    //     setCounter(counter - 10);
    //     // if (counter < 40) {
    //     //     setColor(color = "red");
    //     // }

    //     if (counter == 40 && counter < 80) {
    //         setColor(color = "orange")
    //     } else if (counter >= 80) {
    //         setColor(color = "green")
    //     }
        
    // }
    // function increment() {
    //     setCounter(counter + 10);
    //     if (counter < 40) {
    //         setColor(color = "red");
    //     }
       
    //     else if (counter >= 40 && counter<80) {
    //         setColor(color = "orange")
    //     } else if (counter >= 80){
    //         setColor(color = "green")
    //     }
    //  }
   
    return (
        <div>
            {/* Implement the ProgressBar component logic here */}
            <h1>Progress Bar</h1>
            <div style={outer}>
                <div id='testBgColor' style={inner}
                   
                >
                    <span style={{
                        
                        position: "absolute",
                        left: "50%",
                        transform: "translateX(-50%)",
                    }}>{counter}%   </span>  
                </div>
            </div>
            <button
                onClick={
                    (() => {
                         setCounter((Math.max(0, counter - 10)));
                    })
            }
            >-10%</button>
            <button
                onClick={
                    (() => {
                 setCounter((Math.min(100, counter + 10)));
               })
                }
            >+10%</button>
        </div>
    );
}

export default ProgressBar;


//provided solution



