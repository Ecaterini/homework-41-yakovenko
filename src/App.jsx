import { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";

// функция, которая возвращает Promise c задержкой
function getMessageWithDelay() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Привіт! Це дані з Promise через 2 секунди 🙂");
    }, 2000);
  });
}
const messagePromise = getMessageWithDelay();

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>ДЗ 41.1. Робота з хуком use()</h1>

      {/* Suspense нужен, пока use() ждет Promise */}
      <Suspense fallback={<p>Завантаження повідомлення...</p>}>
        <MessageComponent promise={messagePromise} />
      </Suspense>
    </div>
  );
}

export default App;
