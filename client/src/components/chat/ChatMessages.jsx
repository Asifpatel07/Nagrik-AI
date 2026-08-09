import { AnimatePresence, motion } from "framer-motion";

import { useChat } from "../../hooks/useChat";
import useAutoScroll from "../../hooks/useAutoScroll";

import EmptyChat from "./EmptyChat";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

const ChatMessages = () => {
  const { messages, typing } = useChat();

  const bottomRef = useAutoScroll(
    messages.length + (typing ? 1 : 0)
  );
  const latestAssistantIndex =
    messages
      .map((msg, index) =>
        msg.role === "assistant"
          ? index
          : -1
      )
      .filter((index) => index !== -1)
      .pop();

  console.log(messages);
  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      {messages.length === 0 ? (
        <EmptyChat />
      ) : (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">

          <AnimatePresence initial={false}>

            {messages.map((message, index) => {
             
              const isLatestAssistant =
                message.role === "assistant" &&
                index === latestAssistantIndex;

              return (
                <motion.div
                  key={message._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <MessageBubble
                    message={message}
                    isLatestAssistant={isLatestAssistant}
                  />
                </motion.div>
              );
            })}

          </AnimatePresence>

          {false && (
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
              }}
            >
              <TypingIndicator />
            </motion.div>
          )}

          <div ref={bottomRef} />

        </div>
      )}
    </div>
  );
};

export default ChatMessages;