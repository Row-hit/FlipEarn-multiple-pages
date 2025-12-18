import { createSlice } from "@reduxjs/toolkit";

const ChatSlice = createSlice({
  name: "chat",
  initialState: {
    listing: null,
    isOpen: false,
    chatId: null,
  },
  reducers: {
    setChat: (state, action) => {
      state.listing = action.payload.listing;
      state.isOpen = true;
      if (action.payload.chatId) {
        state.chatId = action.payload.chatId;
      }
    },
    clearChat: (state) => {
      state.listing = null;
      state.isOpen = false;
      state.chatId = null;
    },
  },
});

export const { setChat, clearChat } = ChatSlice.actions;

export default ChatSlice.reducer;
