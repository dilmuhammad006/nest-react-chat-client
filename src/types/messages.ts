export interface User {
  id: string;
  name: string;
  roomId: string;
}

export interface Room {
  id: string;
  name: string;
  createdAt: string;
}

export interface Message {
  id: string;
  text: string;
  createdAt: string;
  type: "Own" | "Join" | "Other";
  roomId: string;
  room: Room;
  userId: string;
  user: User;
}

export interface MessageProps {
  text: string;
  user: string;
  time: string;
  type: "Own" | "Join" | "Other";
}
export interface CommonMessageProps {
  message: string;
}
