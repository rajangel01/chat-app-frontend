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
    <div className="h-screen flex overflow-hidden">
      <Sidebar onOpenSearch={() => setSearchOpen(true)} />
      <ChatWindow />
      {searchOpen && (
        <UserSearchModal
          onClose={() => setSearchOpen(false)}
          onSelectUser={(id) => startDirectChat(id)}
        />
      )}
    </div>
  );
}
