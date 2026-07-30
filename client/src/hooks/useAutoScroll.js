import { useEffect, useRef } from "react";

const useAutoScroll = (dependency) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [dependency]);

  return bottomRef;
};

export default useAutoScroll;