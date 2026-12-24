import { create } from "zustand";
import api from "../services/api";

export const useChatStore = create((set, get) => ({
  conversations: [],
  activeConversation: null,
  messages: [],
  hasMore: false,
  nextCursor: null,
  onlineUsers: new Set(),
  typingUsers: {},

  fetchConversations: async () => {
    const { data } = await api.get("/conversations");
    set({ conversations: data.conversations });
  },

  clearActiveConversation: () => set({ activeConversation: null }),

  selectConversation: async (conv) => {
    set({ activeConversation: conv, messages: [], hasMore: false, nextCursor: null });
    const { data } = await api.get(`/messages/${conv._id}?limit=30`);
    set((state) => ({
      messages: data.messages,
      hasMore: data.hasMore,
      nextCursor: data.nextCursor,
      conversations: state.conversations.map((c) =>
        c._id === conv._id ? { ...c, unreadCount: 0 } : c
      ),
    }));
  },

  loadOlderMessages: async () => {
    const { activeConversation, nextCursor, hasMore } = get();
    if (!activeConversation || !hasMore || !nextCursor) return;
    const { data } = await api.get(
      `/messages/${activeConversation._id}?limit=30&before=${encodeURIComponent(nextCursor)}`
    );
    set((state) => ({
      messages: [...data.messages, ...state.messages],
      hasMore: data.hasMore,
      nextCursor: data.nextCursor,
    }));
  },

  startDirectChat: async (recipientId) => {
    const { data } = await api.post("/conversations", {
      type: "direct",
      participantIds: [recipientId],
    });
    const conv = data.conversation;
    set((state) => {
      const exists = state.conversations.some((c) => c._id === conv._id);
      return {
        conversations: exists ? state.conversations : [conv, ...state.conversations],
      };
    });
    await get().selectConversation(conv);
  },

  addOptimisticMessage: (tempMsg) =>
    set((state) => ({
      messages: [...state.messages, tempMsg],
    })),

  appendMessage: (msg) =>
    set((state) => {
      // Agar active conversation ka message nahi hai to ignore karein
      if (state.activeConversation?._id !== msg.conversationId) return state;

      // Check karein ki kya yeh hamara hi temporary message hai
      const tempIndex = state.messages.findIndex(
        (m) =>
          m.isOptimistic &&
          m.content === msg.content &&
          (m.sender?._id || m.sender) === (msg.sender?._id || msg.sender)
      );

      if (tempIndex !== -1) {
        const updated = [...state.messages];
        updated[tempIndex] = msg; // Temp message ko real DB message se replace kar dein
        return { messages: updated };
      }

      // Duplicate check (safety ke liye)
      if (state.messages.some((m) => m._id === msg._id)) return state;

      return { messages: [...state.messages, msg] };
    }),

  updateConversationPreview: ({ conversationId, lastMessage, lastMessageAt }, currentUserId) =>
    set((state) => {
      const updated = state.conversations.map((c) => {
        if (c._id !== conversationId) return c;
        const isActive = state.activeConversation?._id === conversationId;
        const isFromOther = lastMessage.senderId?._id !== currentUserId;
        return {
          ...c,
          lastMessage,
          lastMessageAt,
          unreadCount: !isActive && isFromOther ? (c.unreadCount || 0) + 1 : c.unreadCount,
        };
      });
      updated.sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
      return { conversations: updated };
    }),

  setOnlineUsers: (ids) => set({ onlineUsers: new Set(ids) }),

  setUserOnline: (id) =>
    set((state) => {
      const next = new Set(state.onlineUsers);
      next.add(id);
      return { onlineUsers: next };
    }),

  setUserOffline: (id) =>
    set((state) => {
      const next = new Set(state.onlineUsers);
      next.delete(id);
      return { onlineUsers: next };
    }),

  setTyping: (conversationId, userId, isTyping) =>
    set((state) => {
      const current = new Set(state.typingUsers[conversationId] || []);
      isTyping ? current.add(userId) : current.delete(userId);
      return { typingUsers: { ...state.typingUsers, [conversationId]: current } };
    }),
}));
