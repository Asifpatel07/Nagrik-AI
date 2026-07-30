import { useChat } from "../../hooks/useChat";
import useAutoScroll from "../../hooks/useAutoScroll";

import MessageBubble from "./MessageBubble";
import EmptyChat from "./EmptyChat";
import TypingIndicator from "./TypingIndicator";
import { motion } from "framer-motion";

const ChatMessages = () => {

  const {
    messages,
    typing
  } = useChat();
  console.log("messg", messages.length)
  const bottomRef = useAutoScroll(
    messages.length + (typing ? 1 : 0)
  );

  <div className="flex-1 overflow-y-auto">

    {

    messages.length == 0 ? <EmptyChat/> : <>

    {messages.map((message) => (
      <motion.div

        initial={{
        opacity:0,
        y:20
        }}

        animate={{
        opacity:1,
        y:0
        }}

        transition={{
        duration:.25
        }}

        >

        <MessageBubble key={message.id} message={message} />

      </motion.div>
      

    ))}

    </>

  }

  </div>

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">

        {messages.map((message) => (
          <motion.div

            initial={{
            opacity:0,
            y:20
            }}

            animate={{
            opacity:1,
            y:0
            }}

            transition={{
            duration:.25
            }}

            >

            <MessageBubble key={message.id} message={message} />

          </motion.div>
        ))}

        {typing && <TypingIndicator />}

        <div ref={bottomRef} />

      </div>

    </div>
  );
};

export default ChatMessages;