import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const Modal = ({
  open,
  onClose,
  title,
  children,
  footer,
}) => {
  return (
    <AnimatePresence>

      {open && (

        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-50"
          />

          <motion.div
            initial={{
              opacity: 0,
              scale: .95,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: .95,
              y: 30,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden"
            >
              {/* Header */}

              <div className="flex justify-between items-center border-b p-6">

                <h2 className="font-bold text-xl">

                  {title}

                </h2>

                <button
                  onClick={onClose}
                >
                  <X />
                </button>

              </div>

              {/* Body */}

              <div className="p-6">

                {children}

              </div>

              {/* Footer */}

              {footer && (

                <div className="border-t p-6">

                  {footer}

                </div>

              )}

            </div>

          </motion.div>
        </>
      )}

    </AnimatePresence>
  );
};

export default Modal;