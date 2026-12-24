import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { getSocket } from "../services/socket";
import { Send, ArrowLeft } from "lucide-react";

export default function ChatWindow({ onBack }) {
  const { user } = useAuthStore();
  const {
    activeConversation,
    messages,
    hasMore,
    loadOlderMessages,
    onlineUsers,
    typingUsers,
  } = useChatStore();

  const [text, setText] = useState("");
  const bottomRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!activeConversation) return;
    const socket = getSocket();
    socket?.emit("join_conversation", {
      conversationId: activeConversation._id,
    });

    return () => {
      socket?.emit("leave_conversation", {
        conversationId: activeConversation._id,
      });
    };
  }, [activeConversation?._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    const lastMsg = messages[messages.length - 1];
    if (activeConversation && lastMsg && lastMsg.senderId?._id !== user._id) {
      getSocket()?.emit("message_read", {
        conversationId: activeConversation._id,
        messageId: lastMsg._id,
      });
    }
  }, [messages.length, activeConversation?._id]);

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-400">
        Select a conversation or start a new chat
      </div>
    );
  }

  const other =
    activeConversation.type === "direct"
      ? activeConversation.participants?.find((p) => p._id !== user._id)
      : null;
  const headerTitle =
    activeConversation.type === "group"
      ? activeConversation.name
      : other?.fullName;
  const isOnline = other ? onlineUsers.has(other._id) : false;
  const activeTypers = typingUsers[activeConversation._id];
  const isSomeoneTyping = activeTypers && activeTypers.size > 0;

  const handleTyping = (val) => {
    setText(val);
    const socket = getSocket();
    if (!socket) return;
    socket.emit("typing_start", { conversationId: activeConversation._id });
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing_stop", { conversationId: activeConversation._id });
    }, 1200);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const socket = getSocket();
    socket?.emit(
      "send_message",
      {
        conversationId: activeConversation._id,
        content: trimmed,
        clientMessageId: crypto.randomUUID(),
      },
      (ack) => {
        if (!ack?.ok) console.error("Send failed:", ack?.error);
      },
    );

    socket?.emit("typing_stop", { conversationId: activeConversation._id });
    setText("");
  };

  return (
    <main className="flex-1 flex flex-col bg-gray-50 h-full">
      <header className="px-4 py-3.5 bg-white border-b flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="md:hidden p-1.5 -ml-1.5 rounded-lg hover:bg-gray-100 text-gray-700"
          title="Back to chats"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="font-semibold text-gray-900">{headerTitle}</h2>
          <p
            className={`text-xs ${
              isSomeoneTyping
                ? "text-emerald-600 font-medium animate-pulse"
                : isOnline
                ? "text-emerald-600"
                : "text-gray-500"
            }`}
          >
            {isSomeoneTyping
              ? "typing..."
              : activeConversation.type === "direct"
              ? isOnline
                ? "Online"
                : "Offline"
              : `${activeConversation.participants?.length || 0} members`}
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {hasMore && (
          <div className="text-center">
            <button
              onClick={loadOlderMessages}
              className="text-xs text-indigo-600 hover:underline bg-white px-3 py-1 rounded-full shadow-sm"
            >
              Load older messages
            </button>
          </div>
        )}

        {messages.map((msg) => {
          const isOwn = msg.senderId?._id === user._id;
          return (
            <div
              key={msg._id}
              className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md px-3.5 py-2 rounded-2xl text-sm shadow-sm ${
                  isOwn
                    ? "bg-indigo-600 text-white rounded-br-sm"
                    : "bg-white text-gray-900 rounded-bl-sm"
                }`}
              >
                {activeConversation.type === "group" && !isOwn && (
                  <p className="text-[11px] font-semibold text-indigo-600 mb-0.5">
                    {msg.senderId?.fullName}
                  </p>
                )}
                <p className="whitespace-pre-wrap break-words">
                  {msg.deletedAt ? "This message was deleted" : msg.content}
                </p>
                <p
                  className={`text-[10px] mt-1 text-right ${
                    isOwn ? "text-indigo-200" : "text-gray-400"
                  }`}
                >
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 bg-white border-t flex items-center gap-2"
      >
        <input
          value={text}
          onChange={(e) => handleTyping(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 text-sm outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full"
        >
          <Send size={18} />
        </button>
      </form>
    </main>
  );
}
