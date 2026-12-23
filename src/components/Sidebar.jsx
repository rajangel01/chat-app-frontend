import { MessageSquarePlus, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

export default function Sidebar({ onOpenSearch, onSelectChat }) {
  const { user, logout } = useAuthStore();
  const { conversations, activeConversation, selectConversation, onlineUsers } = useChatStore();

  const getChatMeta = (conv) => {
    if (conv.type === "group") return { title: conv.name, isOnline: false };
    const other = conv.participants?.find((p) => p._id !== user._id);
    return {
      title: other?.fullName || "Unknown User",
      isOnline: other ? onlineUsers.has(other._id) : false,
    };
  };

  const handleOpenChat = (conv) => {
    selectConversation(conv);
    onSelectChat?.();
  };

  return (
    <aside className="w-full border-r bg-white flex flex-col h-full">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h1 className="font-bold text-gray-900">{user.fullName}</h1>
          <p className="text-xs text-gray-500">@{user.username}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            title="New Chat"
            className="p-2 rounded-lg hover:bg-gray-100 text-indigo-600"
          >
            <MessageSquarePlus size={20} />
          </button>
          <button
            onClick={logout}
            title="Logout"
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y">
        {conversations.map((conv) => {
          const { title, isOnline } = getChatMeta(conv);
          const isSelected = activeConversation?._id === conv._id;
          return (
            <button
              key={conv._id}
              type="button"
              onClick={() => handleOpenChat(conv)}
              className={`w-full text-left p-3.5 hover:bg-gray-50 flex items-center justify-between ${
                isSelected ? "bg-indigo-50" : ""
              }`}
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-gray-900 truncate">{title}</span>
                  {isOnline && <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />}
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  {conv.lastMessage?.content || "No messages yet"}
                </p>
              </div>
              {conv.unreadCount > 0 && (
                <span className="bg-indigo-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  {conv.unreadCount}
                </span>
              )}
            </button>
          );
        })}
        {conversations.length === 0 && (
          <p className="text-center text-sm text-gray-400 p-8">
            Click the + icon to start a conversation.
          </p>
        )}
      </div>
    </aside>
  );
}