import { useState } from "react";
function Counter(){
    const[count, setCount] = useState(0);

    const handleIncrement =() =>setCount(prev=>prev+1);
    const handleDecrement =() =>setCount(prev=>prev-1);
    const handleReset     =() =>setCount(0);
    return(
        <div>
          <h2>Count: {count}</h2>
          <button onClick={handleDecrement}>-</button>
          <button onClickk={handleReset}>reset</button>
          <button onClick={handleIncrement}>+</button>
          </div>
    );
    
}
export default Counter;