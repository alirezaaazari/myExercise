import { useState } from "react";

function App() {
  let s = ["a", "f", "v", "b"];
  const [counter, setCounter] = useState(0);
  const [cont, set] = useState(0);
  const content = "سلام دنیا";
  const price = 1200000;

  function clicked() {
    console.log("click me 2 is clicked");
  }

  return (
    <>
      <h1 className="bg-danger txt-white">{content}</h1>
      <h2 className={["bg-black", "txt-white"].join(" ")}>
        {price.toLocaleString() + " $"}
      </h2>
      <button
        onClick={() => {
          console.log("clicked");
        }}
      >
        click me
      </button>
      <button onClick={clicked}>click me 2</button>
      <hr />
      <button
        onClick={() => {
          if (counter > 0) {
            setCounter(counter - 1);
          }
        }}
      >
        -
      </button>
      <span id="counter-span"> {counter} </span>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        +
      </button>

      <button
        onClick={() => {
          set(cont + 1);
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          set(cont - 1);
        }}
      >
        -
      </button>

      <span>{s[cont]}</span>
    </>
  );
}

export default App;
