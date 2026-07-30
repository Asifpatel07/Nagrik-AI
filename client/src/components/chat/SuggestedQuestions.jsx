import { FileText } from "lucide-react";

const suggestions = [

"How do I apply for Income Certificate?",

"What documents are required for Birth Certificate?",

"How much fee for Domicile Certificate?",

"Where should I apply for Caste Certificate?"

];

const SuggestedQuestions = ({ onSelect }) => {

return(

<div className="grid gap-3 md:grid-cols-2 mt-10 w-full max-w-4xl">

{

suggestions.map(question=>(

<button

key={question}

onClick={()=>onSelect(question)}

className="

bg-white

border

rounded-2xl

p-5

text-left

hover:border-[#1E3A8A]

hover:shadow-lg

transition

"

>
<FileText />
{question}

</button>

))

}

</div>

)

}

export default SuggestedQuestions;