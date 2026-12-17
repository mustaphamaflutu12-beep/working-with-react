const messages = [];

function MessageList() {
  if (messages.length === 0) {
    return <p>No new messages</p>;
  }

  return (
    <ul>
      {messages.map((message, index) => (
        <li key={index}>{message}</li>
      ))}
    </ul>
  );
}

export default MessageList;
