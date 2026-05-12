import ProfilePic from "../assets/pfp.png"


export function ChatMessage({ message, sender }) {

  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img src={ProfilePic} className="chat-message-profile" />
      )}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src={ProfilePic} className="chat-message-profile" />
      )}
    </div>
  );
}