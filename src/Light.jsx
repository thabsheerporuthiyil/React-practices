import { useState } from "react";

export default function Light() {
  const [bulb, setBulb] = useState(Array(3).fill(false));

  const handleClick = () => {
    const onclick = bulb.filter((b) => b).length;
    if (bulb.every((x) => x === true)) {
      setBulb(Array(3).fill(false));
    } else {
      setBulb((prev) => prev.map((b, i) => (i === onclick ? true : b)));
    }
  };

  return (
    <div>
      {bulb.map((val, i) => (
        <div
          key={i}
          style={{
            border: "1px solid black",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            background: val === true ? "green" : "white",
          }}
        ></div>
      ))}
      <button onClick={handleClick}>Click</button>
    </div>
  );
}
