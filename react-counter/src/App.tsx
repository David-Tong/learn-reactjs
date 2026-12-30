import { useState } from "react";

export default function App() {
  const [counter, setCounter] = useState(0);

  const add = () => {
    setCounter((prev) => prev + 1);
  };

  const clear = () => {
    setCounter(0);
  };

  return (
    <>
      <p>Counter : {counter}</p>
      <button
        onClick={() => {
          add();
        }}
      >
        Add
      </button>
      <button onClick={() => clear()}>Clear</button>
    </>
  );
}
