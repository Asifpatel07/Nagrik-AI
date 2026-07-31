import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
// import { cn } from "../../utils/cn";
import clsx from "clsx";

const Drawer = ({
  open,
  onClose,
  title,
  children,
  width = "320px",
  position = "left",
  className,
}) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    if (open) {
      window.addEventListener("keydown", handleEsc);
    }

    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  const initial =
    position === "left"
      ? { x: "-100%" }
      : { x: "100%" };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          />

          {/* Drawer */}

          <motion.aside
            initial={initial}
            animate={{ x: 0 }}
            exit={initial}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 28,
            }}
            className={clsx(
              "fixed top-0 z-50 flex h-full flex-col bg-white shadow-2xl",
              position === "left"
                ? "left-0 border-r"
                : "right-0 border-l",
              className
            )}
            style={{
              width,
            }}
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b p-5">

              <h2 className="font-bold text-lg">

                {title}

              </h2>

              <button
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="flex-1 overflow-y-auto">

              {children}

            </div>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Drawer;