import { io } from "socket.io-client";
import cls from "./home.module.css";
import { useForm } from "react-hook-form";
import type { JoinRoomProps } from "../../types";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router";
import { useEffect } from "react";

const socket = io("http://localhost:2006", { transports: ["websocket"] });

const Home = () => {
  const { register, handleSubmit, reset } = useForm<JoinRoomProps>();
  const navigate = useNavigate();

  useEffect(() => {
    socket.on("reply-error", (error) => {
      toast.error(error);
    });

    socket.on("reply-success", (message) => {
      toast.success(message);
      navigate("/room-join");
    });

    return () => {
      socket.off("reply-error");
      socket.off("reply-success");
    };
  }, [navigate]);

  const createRoom = (data: JoinRoomProps) => {
    socket.emit("create-room", data);
    reset();
  };

  return (
    <div className={cls["home-wrapper"]}>
      <h2>Welcome</h2>
      <form onSubmit={handleSubmit(createRoom)}>
        <input
          type="text"
          placeholder="Enter the room name"
          {...register("roomName")}
        />
        <button type="submit">Create room</button>
      </form>
      <p>or</p>
      <NavLink to={"/room-join"}>Join room</NavLink>
    </div>
  );
};

export default Home;
