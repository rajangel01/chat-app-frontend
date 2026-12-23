import { useState } from "react";
import { Search, X } from "lucide-react";
import api from "../services/api";

export default function UserSearchModal({ onClose, onSelectUser }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);
    if (!value.trim()) return setResults([]);
    const { data } = await api.get(`/users/search?q=${encodeURIComponent(value)}`);
    setResults(data.users);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold text-gray-800">Start New Chat</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-center border rounded-lg px-3 py-2 gap-2">
            <Search size={18} className="text-gray-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by username or name..."
              className="w-full outline-none text-sm"
            />
          </div>
          <div className="mt-3 max-h-64 overflow-y-auto divide-y">
            {results.map((u) => (
              <button
                key={u._id}
                onClick={() => {
                  onSelectUser(u._id);
                  onClose();
                }}
                className="w-full text-left py-2.5 px-2 hover:bg-gray-50 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-sm text-gray-900">{u.fullName}</p>
                  <p className="text-xs text-gray-500">@{u.username}</p>
                </div>
                <span className="text-xs text-indigo-600 font-medium">Message</span>
              </button>
            ))}
            {query && results.length === 0 && (
              <p className="text-center text-sm text-gray-400 py-6">No users found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
