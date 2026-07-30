import Navbar from "../components/homepage/Navbar";
import { ChatLayout } from "../components/chat";

const Chat = () => {
  return (
    <div className="h-dvh flex flex-col bg-slate-100">
      <Navbar />

      <main className="flex-1 overflow-hidden">
        <ChatLayout />
      </main>
    </div>
  );
};

export default Chat;