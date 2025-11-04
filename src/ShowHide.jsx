import { useState } from "react";

function ShowHide(){
    const [showText,setShowText]=useState(true);

    function handler(){
        setShowText(!showText)
    }

    return (
        <div>
            <button onClick={handler}>
                {showText?"Hide Text":"Show Text"}
            </button>
            {showText && <p>The text is toggled</p>}
        </div>
    )
}
export default ShowHide;    