import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h1>Counter Application</h1>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default Counter;
