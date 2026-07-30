import { Menu, Bot } from "lucide-react";

const ChatHeader = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b h-16 px-4 md:px-6 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <button
          onClick={onMenuClick}
          className="lg:hidden"
        >
          <Menu />
        </button>

        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">

          <Bot className="text-[#1E3A8A]" />

        </div>

        <div>

          <h2 className="font-bold">

            Nagrik AI

          </h2>

          <p className="text-xs text-slate-500">

            Government Assistant

          </p>

        </div>

      </div>

    </header>
  );
};

export default ChatHeader;