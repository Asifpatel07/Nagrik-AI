import { useMemo, useState } from "react";
import { Clock, Plus } from "lucide-react";

import { useChat } from "../../hooks/useChat";

import ChatHistoryItem from "./ChatHistoryItem";
import SearchInput from "../common/SearchInput";
import EmptyState from "../common/EmptyState";

const ChatSidebar = () => {
  const {
    chats,
    activeChatId,
    openChat,
    newChat,
    updateChatTitle,
    removeChat,
    loading,
  } = useChat();

  const [search, setSearch] =
    useState("");
console.log("Chats:", chats);
  const filteredChats = useMemo(() => {
    return chats.filter(
      (chat) =>
        chat &&
        (chat.title || "")
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [search, chats]);

  return (
    <div className="h-full flex flex-col bg-white">

      {/* Header */}

      <div className="p-5 border-b">

        <button
          onClick={newChat}
          className="w-full rounded-xl bg-[#1E3A8A] py-3 text-white font-semibold hover:bg-blue-800 transition"
        >
          <span className="flex items-center justify-center gap-2">
            <Plus size={18} />
            New Chat
          </span>
        </button>

      </div>

      {/* Search */}

      <div className="p-5">

        <SearchInput
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search conversations..."
        />

      </div>

      {/* List */}

      <div className="flex-1 overflow-y-auto px-4 pb-4">

        <div className="flex items-center gap-2 mb-4 text-slate-700">

          <Clock size={16} />

          <span className="font-semibold">
            Recent Conversations
          </span>

        </div>

        {loading ? (
          <div className="text-center py-10 text-slate-500">
            Loading...
          </div>
        ) : filteredChats.length === 0 ? (
          <EmptyState
            title="No Conversations"
            description="Start a new conversation."
            className="border-none shadow-none py-10"
          />
        ) : (
          <div className="space-y-2">

            {filteredChats.map(
              (chat) => (
                <ChatHistoryItem
                  key={chat._id}
                  chat={chat}
                  active={
                    chat._id ===
                    activeChatId
                  }
                  onOpen={openChat}
                  onRename={
                    updateChatTitle
                  }
                  onDelete={
                    removeChat
                  }
                />
              )
            )}

          </div>
        )}

      </div>

    </div>
  );
};

export default ChatSidebar;