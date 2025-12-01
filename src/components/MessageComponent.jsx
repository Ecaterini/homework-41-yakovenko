import { use } from "react";

function MessageComponent({ promise }) {
  const message = use(promise);

  return (
    <div>
      <h2>Повідомлення з Promise:</h2>
      <p>{message}</p>
    </div>
  );
}

export default MessageComponent;
