// const STORAGE_KEY = "nagrik-ai-chats";

// export const loadChats = () => {
//   try {
//     const data = localStorage.getItem(STORAGE_KEY);

//     if (!data) return null;

//     return JSON.parse(data);
//   } catch {
//     return null;
//   }
// };

// export const saveChats = (chatState) => {
//   try {
//     const data = {
//       chats: chatState.chats,
//       activeChatId: chatState.activeChatId,
//     };

//     localStorage.setItem(
//       STORAGE_KEY,
//       JSON.stringify(data)
//     );
//   } catch (err) {
//     console.error(err);
//   }
// };

// export const clearChats = () => {
//   localStorage.removeItem(STORAGE_KEY);
// };