import { Route, Routes } from "react-router";
import { ChatPage, HomePage, JoinRoomPage } from "./Pages";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="chat/:roomName/:userName" element={<ChatPage />} />
      <Route path="/room-join" element={<JoinRoomPage />} />
    </Routes>
  );
};

export default App;
