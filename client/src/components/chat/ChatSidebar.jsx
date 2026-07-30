import { Search, Plus, MessageSquare, Clock} from "lucide-react";

const history = ["Income Certificate", "Birth Certificate", "Driving License", "Marriage Certificate"];

const ChatSidebar = () => {

  return(

    <div className="h-full flex flex-col w-full">

      <div className="p-5 border-b">

        <button className="w-full bg-[#1E3A8A] text-white rounded-xl py-3 font-semibold hover:bg-blue-800 transition">
          <span className="flex justify-center items-center gap-2"><Plus size={18} /> New Chat</span>
        </button>

      </div>

      <div className="p-5">

        <div className="relative">

          <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
          <input placeholder="Search chat..." className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none" />

        </div>

      </div>

      <div className="flex-1 overflow-y-auto px-5">

        <div className="flex items-center gap-2 mb-4">
        
          <Clock size={16}/>
          <span className="font-semibold">Recent</span>

        </div>

        <div className="space-y-2">

          {history.map(chat=>(

            <button key={chat} className="w-full text-left rounded-xl p-3 hover:bg-slate-100 transition flex gap-3">

              <MessageSquare size={18} />

              {chat}
            </button>

          ))

        }

      </div>

    </div>

    </div>
  )

}

export default ChatSidebar;