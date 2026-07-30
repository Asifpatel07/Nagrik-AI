import { createSlice } from "@reduxjs/toolkit";

const initialState = {

    currentConversation:null,

    conversations:[],

    messages:[],

    loading:false,

    typing:false,

    error:null

}

const chatSlice=createSlice({

    name:"chat",

    initialState,

    reducers:{

        setMessages:(state,action)=>{

            state.messages=action.payload

        },

        addMessage:(state,action)=>{

            state.messages.push(action.payload)

        },

        setLoading:(state,action)=>{

            state.loading=action.payload

        },

        setTyping:(state,action)=>{

            state.typing=action.payload

        },

        setConversation:(state,action)=>{

            state.currentConversation=action.payload

        },

        setConversations:(state,action)=>{

            state.conversations=action.payload

        },

        setError:(state,action)=>{

            state.error=action.payload

        }

    }

})

export const{

    setMessages,

    addMessage,

    setLoading,

    setTyping,

    setConversation,

    setConversations,

    setError

}=chatSlice.actions

export default chatSlice.reducer