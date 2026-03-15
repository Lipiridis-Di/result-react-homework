import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Декларативный стиль: описываем, что должно быть показано в интерфейсе */}
      <h1>Мой первый React проект 🚀</h1>

      {/* Декларативный стиль: UI автоматически зависит от состояния count */}
      <p>Кликов: {count}</p>

      {/* Императивный момент: по клику явно говорим изменить состояние */}
      <button onClick={() => setCount(count + 5)}>
        +5
      </button>
      {/* Декларативный стиль: React сам отрисует актуальный год */}
      <p>© {new Date().getFullYear()}</p>
    </>
  );
}

export default App;

