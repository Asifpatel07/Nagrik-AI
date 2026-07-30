import { X } from "lucide-react";

import ChatSidebar from "./ChatSidebar";

const MobileSidebar = ({ open, onClose }) => {

  return (

    <>

      <div

        onClick={onClose}

        className={`fixed inset-0 bg-black/40 z-40 transition-opacity lg:hidden bg-black/30 backdrop-blur-sm

        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}

      />

      <div

        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 lg:hidden

        ${open ? "translate-x-0" : "-translate-x-full"}`}

      >

        <div className="flex justify-end p-4">

          <button onClick={onClose}>

            <X />

          </button>

        </div>

        <ChatSidebar />

      </div>

    </>

  );

};

export default MobileSidebar;