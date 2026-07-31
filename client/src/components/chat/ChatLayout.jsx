import { useState } from "react";

import {
  ChatSidebar,
  MobileSidebar,
  ChatHeader,
  ChatMessages,
  ChatInput,
  ContextPanel,
} from ".";

const ChatLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <section className="h-full overflow-hidden">

      <div className="h-full flex">

        {/* Desktop Sidebar */}

        <aside className="hidden lg:flex w-80 bg-white border-r">

          <ChatSidebar />

        </aside>

        {/* Mobile Sidebar */}

        <MobileSidebar

          open={sidebarOpen}

          onClose={() => setSidebarOpen(false)}

        />

        {/* Chat */}

        <main className="flex-1 flex flex-col min-w-0 bg-slate-50">

          <ChatHeader
            onMenuClick={() => setSidebarOpen(true)}
            onNewChat={() => {
              // TODO:
              // Later this will dispatch(createConversation())

              console.log("New Chat");
            }}
          />

          <div className="xl:hidden px-4 pt-4">

            <details className="bg-white rounded-2xl border">

              <summary className="cursor-pointer p-4 font-semibold">

                📄 Current Service

              </summary>

              <div className="p-4">

                <ContextPanel compact />

              </div>

            </details>

          </div>
          <ChatMessages />

          <ChatInput />

        </main>

        {/* Context */}

        <aside className="hidden xl:flex w-96 border-l bg-white">

          <ContextPanel />

        </aside>

      </div>

    </section>
  );
};

export default ChatLayout;