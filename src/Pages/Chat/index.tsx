import { useNavigate, useParams } from "react-router";
import cls from "./chat.module.css";
import { useEffect, useRef, useState, useCallback } from "react";
import { io } from "socket.io-client";
import { type CommonMessageProps, type Message, type User } from "../../types";
import { MessageComp, UserComp } from "../../components";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";

const socket = io("http://localhost:2006", { transports: ["websocket"] });

const Chat = () => {
  const { roomName, userName } = useParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [render, setRender] = useState(false);
  const navigate = useNavigate();
  const { handleSubmit, reset, register } = useForm<CommonMessageProps>();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!roomName) return;

    socket.emit("get-messages", roomName);
    socket.emit("get-users", roomName);

    const handleRoomMessage = (data: Message[]) => {
      setMessages(data);
    };

    const handleUsersByRoom = (data: User[]) => {
      setUsers(data);
    };

    const handleReplyError = (error: string) => {
      toast.error(error);
    };

    socket.on("room-message", handleRoomMessage);
    socket.on("users-by-room", handleUsersByRoom);
    socket.on("reply-error", handleReplyError);

    return () => {
      socket.off("room-message", handleRoomMessage);
      socket.off("users-by-room", handleUsersByRoom);
      socket.off("reply-error", handleReplyError);
      setRender(false);
    };
  }, [roomName, render]);

  const leaveRoom = useCallback(() => {
    if (!roomName || !userName) return;

    socket.emit("leave-room", { roomName, userName });

    const handleLeaveError = (error: string) => {
      toast.error(error);
      socket.off("reply-error", handleLeaveError);
    };

    socket.on("reply-error", handleLeaveError);
    navigate("/");
  }, [roomName, userName, navigate]);

  const handleMessage = useCallback(
    (data: CommonMessageProps) => {
      if (!roomName || !userName || !data.message?.trim()) return;

      socket.emit("add-message", {
        roomName,
        userName,
        text: data.message.trim(),
      });

      const handleMessageError = (error: string) => {
        toast.error(error);
        socket.off("reply-error", handleMessageError);
      };

      socket.on("reply-error", handleMessageError);
      reset();
      setRender(true);
    },
    [roomName, userName, reset]
  );

  if (!roomName || !userName) {
    return <div>Loading...</div>;
  }

  return (
    <div className={cls["chat-wrapper"]}>
      <div className={cls["user-wrapper"]}>
        <p className={cls["users-title"]}>Users</p>
        {users.map((user) => (
          <UserComp userName={user.name} key={user.id} />
        ))}
      </div>
      <div className={cls["message-wrapper"]}>
        <div>
          <div className={cls["title-wrapper"]}>
            <p className={cls["room-name"]}>{roomName}</p>
            <button onClick={leaveRoom}><img src="/logout.png" alt="" className="images" /></button>
          </div>
          <div className={cls["messages"]}>
            {messages.map((message) => (
              <MessageComp
                text={message.text}
                type={message.user.name === userName ? "Own" : "Other"}
                user={message.user.name}
                time={message.createdAt}
                key={message.id}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
        <form
          className={cls["message-input"]}
          onSubmit={handleSubmit(handleMessage)}
        >
          <textarea
            placeholder="type here..."
            {...register("message", { required: true })}
          />
          <button type="submit">
              <img src="/send.png" alt=""  className="images"/>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;

