import {
  Menu,
  Bot,
  ShieldCheck,
  Plus,
} from "lucide-react";
import Badge from "../common/Badge";

const ChatHeader = ({
  onMenuClick,
  onNewChat,
}) => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md">

      <div className="flex h-16 items-center justify-between px-4 md:px-6">

        {/* Left */}

        <div className="flex items-center gap-3">

          <button
            onClick={onMenuClick}
            aria-label="Open sidebar"
            className="rounded-xl p-2 transition hover:bg-slate-100 lg:hidden"
          >
            <Menu size={22} />
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 shadow-sm">

            <Bot
              size={22}
              className="text-[#1E3A8A]"
            />

          </div>

          <div>

            <h1 className="text-lg font-bold text-slate-900">
              Nagrik AI
            </h1>

            <div className="mt-1 flex items-center gap-2 mb-1">

              <Badge
                  variant="success"
                  icon={<ShieldCheck size={14} />}
              >
                  Verified Government Information
              </Badge>

            </div>

          </div>

        </div>

        {/* Right */}

        <button
          onClick={onNewChat}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#1E3A8A]"
        >
          <Plus size={18} />

          <span className="hidden sm:inline">
            New Chat
          </span>

        </button>

      </div>

    </header>
  );
};

export default ChatHeader;