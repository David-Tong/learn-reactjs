import { useRef } from "react";

export default function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <input type="text" ref={inputRef}></input>
      <button
        type="button"
        onClick={() => {
          inputRef.current?.focus();
        }}
      >
        Focus
      </button>
    </>
  );
}
