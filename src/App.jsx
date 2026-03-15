import { useState, createElement } from "react";

function App() {
  const [count, setCount] = useState(0);

  return createElement(
    "div",
    null,

    createElement("h1", null, "Мой первый React проект 🚀"),

    createElement("p", null, "Кликов: " + count),

    createElement(
      "button",
      { onClick: () => setCount(count + 5) },
      "+5"
    ),

    createElement(
      "p",
      null,
      "© " + new Date().getFullYear()
    )
  );
}

export default App;
