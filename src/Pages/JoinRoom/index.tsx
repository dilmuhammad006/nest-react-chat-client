import { useForm } from "react-hook-form";
import cls from "./join.room.module.css";
import { io } from "socket.io-client";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { JoinRoomProps } from "../../types";
const socket = io("http://localhost:2006", { transports: ["websocket"] });
const JoinRoom = () => {
  const { register, reset, handleSubmit } = useForm<JoinRoomProps>();
  const [roomName, setRoomName] = useState("");
  const [userName, setUserName] = useState("");

  const navigate = useNavigate();
  const joinRoom = (data: JoinRoomProps) => {
    setRoomName(data.roomName);
    setUserName(data.userName);
    socket.emit("join-room", data);
    reset();
  };
  useEffect(() => {
    socket.on("reply-error", (error) => {
      toast.error(error);
    });
    socket.on("reply-success", (message) => {
      toast.success(message);
      navigate(`/chat/${roomName}/${userName}`);
    });

    return () => {
      socket.off("reply-error");
      socket.off("reply-success");
    };
  }, [navigate, roomName, userName]);

  return (
    <div className={cls["join-room"]}>
      <h2>Join room</h2>
      <form onSubmit={handleSubmit(joinRoom)}>
        <input
          type="text"
          placeholder="Enter the user name"
          {...register("userName")}
        />
        <input
          type="text"
          placeholder="Enter the room name"
          {...register("roomName")}
        />
        <button type="submit">Join to the room</button>
      </form>
    </div>
  );
};

export default JoinRoom;
