import type { MessageProps } from "../../types";
import cls from "./message.module.css";

const Message = ({ text, time, type, user }: MessageProps) => {
  const center = text.includes("joined") || text.includes("left");
  const createdAt = new Date(time).toLocaleTimeString("uz-Uz");

  const messageClass = center
    ? cls.center
    : type === "Other"
    ? cls.start
    : type === "Own"
    ? cls.end
    : "";

  return (
    <div className={`${cls.messages} ${messageClass}`}>
      <div className={cls.text}>{text}</div>
      {!center && (
        <div className={cls.info}>
          <p>{type === "Own" ? null : user}</p>
          <p>{createdAt}</p>
        </div>
      )}
    </div>
  );
};

export default Message;
