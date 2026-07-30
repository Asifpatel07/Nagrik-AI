import { Bot } from "lucide-react";
import SuggestedQuestions from "./SuggestedQuestions";
import { useChat } from "../../hooks/useChat";

const EmptyChat = () => {

const{

sendMessage

}=useChat();

const hour = new Date().getHours();

const greeting = hour < 12
? "Good Morning"
: hour < 18
? "Good Afternoon"
: "Good Evening";
return(

<div className="flex-1 flex items-center justify-center px-6">

<div className="text-center w-full max-w-4xl">

<div className="w-20 h-20 rounded-full bg-blue-100 mx-auto flex items-center justify-center">

<Bot

size={40}

className="text-[#1E3A8A]"

/>

</div>

<h1 className="mt-8 text-4xl font-bold">

Hi, {greeting} I'm Nagrik AI 👋

</h1>

<p className="mt-4 text-slate-500 leading-8 max-w-2xl mx-auto">

Ask me about

certificates,

documents,

fees,

timelines,

government schemes,

government offices,

or any government service.

</p>

<SuggestedQuestions

onSelect={sendMessage}

/>

</div>

</div>

)

}

export default EmptyChat;