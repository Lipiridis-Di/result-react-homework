import { useState } from "react";

function App() {

  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Мой первый React проект 🚀</h1>

      <p>Кликов: {count}</p>

      <button onClick={() => setCount(count + 5)}>
        +5
      </button>
    </>
  );
}

export default App;