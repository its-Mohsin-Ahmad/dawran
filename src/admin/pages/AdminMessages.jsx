import React, { useState } from 'react';
import {
  Search,
  Send,
  Pin,
  CheckCheck,
  MessageSquare,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const QUICK_REPLIES = [
  'Thank you for contacting DAWRAN.',
  'Your order has been confirmed.',
  'Your order is being processed.',
  'Your order has been shipped.',
  'Please share your order number.',
];

export default function AdminMessages() {
  const {
    conversations,
    sendMessage,
    markConversationRead,
    togglePinConversation,
  } = useAdmin();

  const [activeId, setActiveId] = useState(conversations[0]?.id || null);
  const [search, setSearch] = useState('');
  const [text, setText] = useState('');

  const filtered = conversations
    .filter(
      (c) =>
        !search.trim() ||
        c.customerName.toLowerCase().includes(search.toLowerCase()) ||
        c.lastMessage?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  const activeConv = conversations.find((c) => c.id === activeId) || filtered[0];

  const handleSelect = (conv) => {
    setActiveId(conv.id);
    markConversationRead(conv.id);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !activeConv) return;
    sendMessage(activeConv.id, text.trim());
    setText('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Customer Messages</h1>
        <p className="text-sm text-[#718078]">
          Real-time support inbox with quick replies and order context
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Conversations Sidebar */}
        <div className="lg:col-span-4 border-r border-[#E8EEEA] flex flex-col">
          <div className="p-3 border-b border-[#E8EEEA]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F4F7F5] text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E8EEEA]">
            {filtered.map((conv) => {
              const isSelected = activeConv?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => handleSelect(conv)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition ${
                    isSelected ? 'bg-[#F6E8C8]/40' : 'hover:bg-[#F4F7F5]'
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#103F35] text-[#D6A642] flex items-center justify-center text-xs font-bold">
                      {conv.customerName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    {conv.online && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-sm font-semibold text-[#172522] truncate flex items-center gap-1">
                        {conv.pinned && <Pin className="w-3 h-3 text-[#D6A642]" />}
                        {conv.customerName}
                      </p>
                      <span className="text-[11px] text-[#718078]">{conv.lastTime}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-[#718078] truncate">{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#103F35] text-white text-[10px] font-bold">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-8 flex flex-col bg-[#F4F7F5]/40">
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div className="px-5 py-3.5 bg-white border-b border-[#E8EEEA] flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#172522]">
                    {activeConv.customerName}
                  </h3>
                  <p className="text-xs text-[#718078]">
                    {activeConv.online ? 'Online now' : 'Offline'} • {activeConv.customerEmail}
                  </p>
                </div>
                <button
                  onClick={() => togglePinConversation(activeConv.id)}
                  className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 ${
                    activeConv.pinned
                      ? 'bg-[#F6E8C8] border-[#D6A642] text-[#103F35]'
                      : 'border-[#E8EEEA] text-[#718078]'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5" />
                  {activeConv.pinned ? 'Pinned' : 'Pin'}
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[380px]">
                {activeConv.messages.map((m) => {
                  const isAdmin = m.sender === 'admin';
                  return (
                    <div
                      key={m.id}
                      className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                          isAdmin
                            ? 'bg-[#103F35] text-white rounded-br-none'
                            : 'bg-white text-[#172522] border border-[#E8EEEA] rounded-bl-none'
                        }`}
                      >
                        <p>{m.text}</p>
                        <div
                          className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                            isAdmin ? 'text-white/70' : 'text-[#718078]'
                          }`}
                        >
                          <span>{m.time}</span>
                          {isAdmin && <CheckCheck className="w-3 h-3 text-[#D6A642]" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Replies */}
              <div className="px-4 py-2 bg-white border-t border-[#E8EEEA] flex gap-2 overflow-x-auto">
                {QUICK_REPLIES.map((qr, i) => (
                  <button
                    key={i}
                    onClick={() => setText(qr)}
                    className="shrink-0 px-3 py-1 rounded-full bg-[#F4F7F5] hover:bg-[#F6E8C8] text-[11px] font-medium text-[#172522] transition"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              {/* Input */}
              <form
                onSubmit={handleSend}
                className="p-3 bg-white border-t border-[#E8EEEA] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type a message to customer..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#F4F7F5] text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A]"
                >
                  <Send className="w-4 h-4 text-[#D6A642]" />
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-[#718078]">
              <MessageSquare className="w-10 h-10 mb-2 opacity-40" />
              <p className="text-sm">Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
