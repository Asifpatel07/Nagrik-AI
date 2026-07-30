import {useDispatch,useSelector} from "react-redux";

import{addMessage, setTyping, setLoading} from "../store/chatSlice";

export const useChat=()=>{

    const dispatch=useDispatch();

    const{messages, loading, typing }=useSelector(state=>state.chat);
    const createMessage = (role, content) => ({
        id: crypto.randomUUID(),
        role,
        content,
        createdAt: new Date().toISOString(),
        status: "sent",
    });
    const aiResponseMarkdown = `
        # Income Certificate

        ## 📄 Required Documents

        - Aadhaar Card
        - Address Proof
        - Passport Size Photo
        - Income Proof

        ---

        ## 🏢 Where to Apply

        Visit your nearest **Tehsil Office** or apply 
        through the official state portal.

        ---

        ## 💰 Fee

        ₹20

        ---

        ## ⏳ Timeline

        7–15 Working Days

        ---

        ## 💡 Tips

        - Carry original documents for verification.
        - Keep photocopies ready.
        - Double-check office timings before visiting.

        ---

        ## 🔗 Official Website

        https://aaplesarkar.mahaonline.gov.in
        `;
    const sendMessage = async (text) => {

        dispatch(addMessage(createMessage("user", text)));

        dispatch(setTyping(true));

        setTimeout(() => {
        dispatch(
            addMessage(
            createMessage(
                "assistant",
                aiResponseMarkdown
            )
            )
        );

        dispatch(setTyping(false));
        }, 1500);
    }

    return{messages, loading, typing, sendMessage}

}