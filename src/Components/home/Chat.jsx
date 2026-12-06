import { useEffect, useRef, useState } from "react";
import { Building2, MessageCircle, Search, Send } from "lucide-react";
import Navb from "./HomeNav";
import { API_URL, apiFetch } from "../../api.js";
import "../../styles/businesschat.css";
import "../../styles/ChatLayout.css";

export default function Chat() {
  const userId = JSON.parse(localStorage.getItem("id") || "null");
  const [businesses, setBusinesses] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [recipientId, setRecipientId] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const messagesRef = useRef(null);
  const shouldStickToBottom = useRef(true);
  const threadRequestRef = useRef(0);

  useEffect(() => {
    let active = true;
    const loadContacts = async () => {
      if (!userId) return;
      try {
        const [businessResponse, contactResponse] = await Promise.all([fetch(`${API_URL}/businesses`), apiFetch(`/getcontacts/${userId}`)]);
        const businessData = await businessResponse.json();
        const contactData = await contactResponse.json();
        if (!active) return;
        setBusinesses(Array.isArray(businessData) ? businessData : []);
        setContacts(contactData.contacts || []);
        setRecipientId((currentRecipientId) => currentRecipientId || contactData.contacts?.[0]?.contactId || "");
      } catch (error) { if (active) setStatus(error.message || "Could not load conversations"); }
      finally { if (active) setLoading(false); }
    };
    loadContacts();
    const poll = window.setInterval(loadContacts, 3000);
    return () => { active = false; window.clearInterval(poll); };
  }, [userId]);
  useEffect(() => {
    if (!userId || !recipientId) { setMessages([]); return; }
    let active = true;
    const loadThread = async () => {
      const requestId = ++threadRequestRef.current;
      try {
        const response = await apiFetch(`/thread?u1=${encodeURIComponent(userId)}&u2=${encodeURIComponent(recipientId)}`);
        const data = await response.json();
        if (response.status === 404) {
          if (active && requestId === threadRequestRef.current) setMessages([]);
          return;
        }
        if (!response.ok) throw new Error(data.error || "Could not load this conversation");
        if (active && requestId === threadRequestRef.current) setMessages(data.chat?.chats || []);
      } catch {
        if (active) setStatus("Could not load this conversation");
      }
    };
    loadThread();
    const poll = window.setInterval(loadThread, 2500);
    return () => { active = false; window.clearInterval(poll); };
  }, [userId, recipientId]);
  useEffect(() => { if (shouldStickToBottom.current) bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const handleMessagesScroll = () => { const element = messagesRef.current; if (!element) return; shouldStickToBottom.current = element.scrollHeight - element.scrollTop - element.clientHeight < 100; };

  const send = async (event) => {
    event.preventDefault();
    if (!input.trim() || !recipientId || sending) return;
    setSending(true); setStatus("");
    shouldStickToBottom.current = true;
    threadRequestRef.current += 1;
    try {
      const response = await apiFetch("/find-create-contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ u1: userId, u2: recipientId, user1_type: "individual", user2_type: "business", message: input.trim(), sender: userId, receiver: recipientId }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Message could not be sent");
      threadRequestRef.current += 1;
      setMessages(data.chat?.chats || []); setInput("");
    } catch (error) { setStatus(error.message); }
    finally { setSending(false); }
  };

  const available = businesses.filter((business) => business.name?.toLowerCase().includes(search.toLowerCase()) || contacts.some((contact) => contact.contactId === business._id));
  const active = businesses.find((business) => business._id === recipientId);
  const contact = contacts.find((item) => item.contactId === recipientId);

  return <><Navb /><main className="business-chat-page"><div className="business-chat-inner"><header className="business-chat-heading"><div><span className="chat-kicker">Your conversations</span><h1>Messages</h1><p>Talk directly with businesses hiring on JobsBase.</p></div><span className="chat-count">{contacts.length} conversations</span></header>{status && <div className="alert alert-danger">{status}</div>}<div className="business-chat-layout"><aside className="chat-contacts"><div className="chat-contacts-heading"><strong>Businesses</strong><span>{businesses.length}</span></div><div className="chat-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search businesses" /></div>{loading ? <p className="empty-chat">Loading businesses...</p> : available.length === 0 ? <p className="empty-chat">No businesses found.</p> : available.map((business) => { const existing = contacts.find((item) => item.contactId === business._id); return <button className={`chat-contact ${recipientId === business._id ? "active" : ""}`} key={business._id} onClick={() => { setRecipientId(business._id); setStatus(""); shouldStickToBottom.current = true; }}><span className="contact-avatar"><Building2 size={17} /></span><span className="contact-copy"><strong>{business.name}</strong><small>{existing?.lastMessage?.message || "Start a conversation"}</small></span></button>; })}</aside><section className="business-chat-window"><header className="business-chat-window-header"><div className="contact-avatar large"><Building2 size={19} /></div><div><h2>{active?.name || contact?.contactName || "Select a business"}</h2><small>{active?.email || contact?.contactEmail || "Choose a business to begin"}</small></div></header><div className="business-chat-messages" ref={messagesRef} onScroll={handleMessagesScroll}>{!recipientId ? <div className="empty-chat centered"><MessageCircle size={28} /><p>Select a business to start a conversation.</p></div> : messages.length === 0 ? <div className="empty-chat centered"><MessageCircle size={28} /><p>No messages yet. Say hello.</p></div> : messages.map((message) => { const mine = String(message.source) === String(userId); return <div key={message.id} className={`chat-message-row ${mine ? "mine" : "theirs"}`}><div className={`message-bubble ${mine ? "mine" : "theirs"}`}><div>{message.message}</div><small>{new Date(message.timestamps).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small></div></div>; })}<div ref={bottomRef} /></div><form className="business-chat-composer" onSubmit={send}><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(event); } }} placeholder={recipientId ? "Write a message..." : "Select a business first"} disabled={!recipientId} rows="1" /><button type="submit" disabled={!input.trim() || sending || !recipientId}><Send size={16} />{sending ? "Sending" : "Send"}</button></form></section></div></div></main></>;
}
