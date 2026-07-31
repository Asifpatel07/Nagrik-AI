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

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      {messages.length === 0 ? (
        <EmptyChat />
      ) : (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">

          <AnimatePresence initial={false}>

            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{
                  opacity: 0,
                  y: 20,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                }}
                transition={{
                  duration: 0.25,
                  ease: "easeOut",
                }}
              >
                <MessageBubble message={message} />
              </motion.div>
            ))}

          </AnimatePresence>

          {typing && (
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