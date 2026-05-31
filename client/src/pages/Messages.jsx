import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile, ArrowLeft, Circle } from 'lucide-react';

const CONTACTS = [
  {
    id: 1,
    name: 'Esther Ogwu',
    avatar: 'EO',
    role: 'Client',
    lastMessage: 'Thank you! See you on Wednesday 😊',
    time: '2 min ago',
    unread: 2,
    online: true,
    color: 'from-brand-nude to-brand-blush',
  },
  {
    id: 2,
    name: 'Aisha Bello',
    avatar: 'AB',
    role: 'Client',
    lastMessage: 'Can I reschedule my appointment for Friday?',
    time: '18 min ago',
    unread: 1,
    online: true,
    color: 'from-purple-200 to-purple-400',
  },
  {
    id: 3,
    name: 'Dr. Tunde Bakare',
    avatar: 'TB',
    role: 'Staff',
    lastMessage: 'I\'ll be 10 minutes late tomorrow morning.',
    time: '1 hr ago',
    unread: 0,
    online: false,
    color: 'from-blue-200 to-blue-400',
  },
  {
    id: 4,
    name: 'Nurse Emma Okafor',
    avatar: 'EO',
    role: 'Staff',
    lastMessage: 'Patient records have been updated ✅',
    time: '3 hrs ago',
    unread: 0,
    online: true,
    color: 'from-green-200 to-green-400',
  },
  {
    id: 5,
    name: 'Joyce Adeniyi',
    avatar: 'JA',
    role: 'Client',
    lastMessage: 'What products do you recommend for acne?',
    time: 'Yesterday',
    unread: 0,
    online: false,
    color: 'from-amber-200 to-amber-400',
  },
  {
    id: 6,
    name: 'Chinwe Okafor',
    avatar: 'CO',
    role: 'Client',
    lastMessage: 'My skin feels so much better after the treatment!',
    time: 'Yesterday',
    unread: 0,
    online: false,
    color: 'from-pink-200 to-pink-400',
  },
];

const INITIAL_MESSAGES = {
  1: [
    { id: 1, from: 'them', text: 'Hi, I just wanted to check — my appointment is still on for Wednesday, right?', time: '10:02 AM' },
    { id: 2, from: 'me', text: 'Yes, your appointment is confirmed for Wednesday at 10:00 AM with Dr. Sarah! 😊', time: '10:05 AM' },
    { id: 3, from: 'them', text: 'Perfect! Should I avoid any skincare products beforehand?', time: '10:06 AM' },
    { id: 4, from: 'me', text: 'Please avoid retinol and exfoliants for 48 hours before your session. Arrive with a clean face — no makeup.', time: '10:08 AM' },
    { id: 5, from: 'them', text: 'Thank you! See you on Wednesday 😊', time: '10:09 AM' },
  ],
  2: [
    { id: 1, from: 'them', text: 'Hello! I was wondering if it\'s possible to reschedule my appointment for Friday instead?', time: '9:40 AM' },
    { id: 2, from: 'me', text: 'Hi Aisha! Let me check availability for you.', time: '9:42 AM' },
    { id: 3, from: 'them', text: 'Can I reschedule my appointment for Friday?', time: '9:43 AM' },
  ],
  3: [
    {
      id: 1, from: 'them', text: 'I\'ll be 10 minutes late tomorrow morning.', time: 'Yesterday'
    },
    { id: 2, from: 'me', text: 'No worries, Dr. Tunde. We\'ll adjust the schedule accordingly.', time: 'Yesterday' },
  ],
  4: [
    { id: 1, from: 'them', text: 'Patient records have been updated ✅', time: '3 hrs ago' },
    { id: 2, from: 'me', text: 'Thanks Emma! Great work today.', time: '3 hrs ago' },
  ],
  5: [
    { id: 1, from: 'them', text: 'What products do you recommend for acne?', time: 'Yesterday' },
  ],
  6: [
    { id: 1, from: 'them', text: 'My skin feels so much better after the treatment!', time: 'Yesterday' },
    { id: 2, from: 'me', text: 'That\'s wonderful to hear, Chinwe! Your consistency with the routine is making a real difference 🌟', time: 'Yesterday' },
  ],
};

const Messages = () => {
  const [selected, setSelected] = useState(CONTACTS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [contacts, setContacts] = useState(CONTACTS);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [mobileView, setMobileView] = useState('list'); // 'list' | 'chat'
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected, messages]);

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  const selectContact = (contact) => {
    setSelected(contact);
    setMobileView('chat');
    // Mark as read
    setContacts(prev => prev.map(c => c.id === contact.id ? { ...c, unread: 0 } : c));
  };

  const sendMessage = () => {
    if (!input.trim() || !selected) return;
    const newMsg = { id: Date.now(), from: 'me', text: input.trim(), time: 'Just now' };
    setMessages(prev => ({ ...prev, [selected.id]: [...(prev[selected.id] || []), newMsg] }));
    setContacts(prev => prev.map(c => c.id === selected.id ? { ...c, lastMessage: input.trim(), time: 'Just now' } : c));
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const currentMessages = messages[selected?.id] || [];
  const totalUnread = contacts.reduce((s, c) => s + c.unread, 0);

  return (
    <div className="flex flex-col gap-0 pb-0 h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Messages</h2>
          <p className="text-sm text-brand-text dark:text-white/40 mt-0.5">
            {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
      </div>

      <div className="flex flex-1 gap-0 glass-panel overflow-hidden min-h-0">
        {/* Contacts List */}
        <div className={`w-full md:w-80 flex-shrink-0 border-r border-brand-nude/40 dark:border-white/10 flex flex-col ${mobileView === 'chat' ? 'hidden md:flex' : 'flex'}`}>
          {/* Search */}
          <div className="p-4 border-b border-brand-nude/40 dark:border-white/10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={15} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-brand-beige/60 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition placeholder:text-brand-text/50 dark:placeholder:text-white/30"
              />
            </div>
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence>
              {filteredContacts.map((contact, i) => (
                <motion.button
                  key={contact.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => selectContact(contact)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-brand-beige/40 dark:hover:bg-white/5 transition text-left border-b border-brand-nude/20 dark:border-white/5 ${selected?.id === contact.id ? 'bg-brand-nude/20 dark:bg-white/5' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${contact.color} flex items-center justify-center text-white font-semibold text-sm shadow-sm`}>
                      {contact.avatar}
                    </div>
                    {contact.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white dark:border-[#1a1015]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="text-sm font-medium text-brand-dark dark:text-white truncate">{contact.name}</span>
                      <span className="text-[10px] text-brand-text dark:text-white/30 flex-shrink-0 ml-2">{contact.time}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-brand-text dark:text-white/40 truncate pr-2">{contact.lastMessage}</span>
                      {contact.unread > 0 && (
                        <span className="flex-shrink-0 w-5 h-5 bg-brand-blush text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
            {filteredContacts.length === 0 && (
              <div className="py-12 text-center text-sm text-brand-text dark:text-white/30">No conversations found</div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        {selected && (
          <div className={`flex-1 flex flex-col min-w-0 ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}`}>
            {/* Chat header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-nude/40 dark:border-white/10 flex-shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileView('list')}
                  className="md:hidden p-1.5 rounded-lg text-brand-text dark:text-white/50 hover:bg-brand-beige dark:hover:bg-white/10 transition mr-1"
                >
                  <ArrowLeft size={18} />
                </button>
                <div className="relative">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center text-white font-semibold text-sm`}>
                    {selected.avatar}
                  </div>
                  {selected.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white dark:border-[#1a1015]" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-dark dark:text-white">{selected.name}</p>
                  <p className="text-xs text-brand-text dark:text-white/40 flex items-center gap-1">
                    <Circle size={6} className={selected.online ? 'fill-green-400 text-green-400' : 'fill-gray-300 text-gray-300'} />
                    {selected.online ? 'Online' : 'Offline'} · {selected.role}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-xl text-brand-text dark:text-white/50 hover:bg-brand-beige dark:hover:bg-white/10 transition" title="Call">
                  <Phone size={18} />
                </button>
                <button className="p-2 rounded-xl text-brand-text dark:text-white/50 hover:bg-brand-beige dark:hover:bg-white/10 transition" title="Video call">
                  <Video size={18} />
                </button>
                <button className="p-2 rounded-xl text-brand-text dark:text-white/50 hover:bg-brand-beige dark:hover:bg-white/10 transition" title="More options">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {currentMessages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.from === 'them' && (
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center text-white text-[10px] font-bold mr-2 mt-1 flex-shrink-0`}>
                      {selected.avatar}
                    </div>
                  )}
                  <div className={`max-w-[65%] ${msg.from === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.from === 'me'
                      ? 'bg-gradient-to-br from-brand-blush to-brand-dark text-white rounded-br-sm'
                      : 'bg-brand-beige/70 dark:bg-white/10 text-brand-dark dark:text-white rounded-bl-sm'
                      }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-brand-text/50 dark:text-white/20 px-1">{msg.time}</span>
                  </div>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-brand-nude/40 dark:border-white/10 flex-shrink-0">
              <div className="flex items-end gap-3 bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 rounded-2xl px-4 py-3">
                <button className="text-brand-text/50 dark:text-white/30 hover:text-brand-dark dark:hover:text-white transition flex-shrink-0 mb-0.5">
                  <Paperclip size={18} />
                </button>
                <textarea
                  rows={1}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder={`Message ${selected.name}...`}
                  className="flex-1 bg-transparent text-sm text-brand-dark dark:text-white placeholder:text-brand-text/40 dark:placeholder:text-white/30 focus:outline-none resize-none max-h-32"
                  style={{ overflowY: 'auto' }}
                />
                <button className="text-brand-text/50 dark:text-white/30 hover:text-brand-dark dark:hover:text-white transition flex-shrink-0 mb-0.5">
                  <Smile size={18} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition shadow-sm ${input.trim() ? 'bg-brand-dark text-white hover:bg-brand-dark/90' : 'bg-brand-nude/50 text-brand-text/40 cursor-not-allowed'}`}
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-[10px] text-brand-text/30 dark:text-white/20 mt-2 text-center">Press Enter to send · Shift+Enter for new line</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
