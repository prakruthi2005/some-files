import React from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { increment,decrement,reset } from './CounterSlice';

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        margin: "20px",
        padding: "60px",
        backgroundColor: "pink",
        border: "2px red solid",
      }}
    >
      <h1 style={{ color: "gray" }}>Counter </h1>
      <hr style={{ backgroundColor: "red", border: "1px red solid" }} />
      <h2 style={{ color: "black", padding: "0px 70px" }}>Count : {count}</h2>
      <button
        onClick={() => dispatch(increment())}
        style={{ backgroundColor: "green" }}
      >
        Increment
      </button>
      <br />
      <br />
      <button
        onClick={() => dispatch(decrement())}
        style={{ backgroundColor: "red" }}
      >
        Decrement
      </button>
      <br />
      <br />
      <button
        onClick={() => dispatch(reset())}
        style={{ backgroundColor: "blue" }}
      >
        Reset
      </button>
      <br />
      <br />
    </div>
  );
}

export default Counter;