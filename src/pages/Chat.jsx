import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import UserSearchModal from "../components/UserSearchModal";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { connectSocket, disconnectSocket } from "../services/socket";

export default function Chat() {
  const user = useAuthStore((s) => s.user);
  const {
    activeConversation,
    clearActiveConversation,
    fetchConversations,
    startDirectChat,
    appendMessage,
    updateConversationPreview,
    setOnlineUsers,
    setUserOnline,
    setUserOffline,
    setTyping,
  } = useChatStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    fetchConversations();
    const socket = connectSocket();

    socket.on("online_users", ({ userIds }) => setOnlineUsers(userIds));
    socket.on("user_online", ({ userId }) => setUserOnline(userId));
    socket.on("user_offline", ({ userId }) => setUserOffline(userId));
    socket.on("new_message", ({ message }) => appendMessage(message));
    socket.on("conversation_updated", (payload) =>
      updateConversationPreview(payload, user._id)
    );
    socket.on("typing_start", ({ conversationId, userId }) =>
      setTyping(conversationId, userId, true)
    );
    socket.on("typing_stop", ({ conversationId, userId }) =>
      setTyping(conversationId, userId, false)
    );

    return () => disconnectSocket();
  }, [user._id]);

  return (
    <div className="h-[100dvh] flex overflow-hidden">
      {/* Mobile par jab koi chat selected NAHI hai tab Sidebar dikhega */}
      <div className={`${activeConversation ? "hidden" : "flex"} md:flex w-full md:w-80 shrink-0 h-full`}>
        <Sidebar onOpenSearch={() => setSearchOpen(true)} />
      </div>

      {/* Mobile par jab koi chat selected HAI tab ChatWindow dikhega */}
      <div className={`${activeConversation ? "flex" : "hidden"} md:flex flex-1 h-full min-w-0`}>
        <ChatWindow onBack={clearActiveConversation} />
      </div>

      {searchOpen && (
        <UserSearchModal
          onClose={() => setSearchOpen(false)}
          onSelectUser={(id) => startDirectChat(id)}
        />
      )}
    </div>
  );
}