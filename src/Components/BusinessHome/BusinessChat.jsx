import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { apiFetch } from "../../api.js";
import "../../styles/Chat.css";
import "../../styles/businesschat.css";
import "../../styles/ChatLayout.css";

export default function BusinessChat() {
  const [searchParams] = useSearchParams();
  const businessId = JSON.parse(localStorage.getItem("id") || "null");
  const [contacts, setContacts] = useState([]);
  const [recipientId, setRecipientId] = useState(searchParams.get("u2") || "");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => document.body.classList.contains("dark-mode"));
  const messagesEndRef = useRef(null);
  const messagesRef = useRef(null);
  const shouldStickToBottom = useRef(true);
  const threadRequestRef = useRef(0);

  useEffect(() => {
    const observer = new MutationObserver(() => setIsDarkMode(document.body.classList.contains("dark-mode")));
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!businessId) return;
    const loadContacts = () => apiFetch(`/getcontacts/${businessId}`).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load conversations");
      setContacts(data.contacts || []);
      if (!recipientId && data.contacts?.[0]?.contactId) setRecipientId(data.contacts[0].contactId);
    }).catch((error) => setStatus(error.message));
    loadContacts();
    const poll = window.setInterval(loadContacts, 2500);
    return () => window.clearInterval(poll);
  }, [businessId, recipientId]);

  useEffect(() => {
    if (!businessId || !recipientId) { setMessages([]); return; }
    let active = true;
    const loadThread = async () => {
      const requestId = ++threadRequestRef.current;
      try {
        const response = await apiFetch(`/thread?u1=${encodeURIComponent(businessId)}&u2=${encodeURIComponent(recipientId)}`);
        const data = await response.json();
        if (response.status === 404) { if (active && requestId === threadRequestRef.current) setMessages([]); return; }
        if (!response.ok) throw new Error(data.error || "Could not load this conversation");
        if (active && requestId === threadRequestRef.current) setMessages(data.chat?.chats || []);
      } catch (error) { if (active) setStatus(error.message); }
    };
    loadThread();
    const poll = window.setInterval(loadThread, 2500);
    return () => { active = false; window.clearInterval(poll); };
  }, [businessId, recipientId]);

  useEffect(() => { if (shouldStickToBottom.current) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const handleMessagesScroll = () => { const element = messagesRef.current; if (!element) return; shouldStickToBottom.current = element.scrollHeight - element.scrollTop - element.clientHeight < 100; };

  const sendMessage = async (event) => {
    event.preventDefault();
    if (!input.trim() || !businessId || !recipientId || sending) return;
    setStatus("");
    setSending(true);
    shouldStickToBottom.current = true;
    threadRequestRef.current += 1;
    try {
      const response = await apiFetch("/find-create-contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ u1: businessId, u2: recipientId, user1_type: "business", user2_type: "individual", message: input.trim(), sender: businessId, receiver: recipientId }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Message could not be sent");
      threadRequestRef.current += 1;
      setMessages(data.chat?.chats || []); setInput("");
    } catch (error) { setStatus(error.message); }
    finally { setSending(false); }
  };

  const activeContact = contacts.find((contact) => contact.contactId === recipientId);

  return <>
    <BusinessNavbar />
    <main className={`business-chat-page ${isDarkMode ? "dark-mode" : ""}`}>
      <div className="business-chat-inner">
        <header className="business-chat-heading"><div><span className="chat-kicker">Candidate conversations</span><h1>Business inbox</h1><p>Respond to job hunters and keep every conversation in one place.</p></div><span className="chat-count">{contacts.length} {contacts.length === 1 ? "conversation" : "conversations"}</span></header>
        {status && <div className="alert alert-danger" role="alert">{status}</div>}
        <div className="business-chat-layout">
          <aside className="chat-contacts"><div className="chat-contacts-heading"><strong>Inbox</strong><span>{contacts.length}</span></div>{contacts.length === 0 ? <p className="empty-chat">No conversations yet. Applicants will appear here after they message you.</p> : contacts.map((contact) => <button key={contact.contactId} className={`chat-contact ${recipientId === contact.contactId ? "active" : ""}`} onClick={() => { setRecipientId(contact.contactId); setStatus(""); }}><span className="contact-avatar">{contact.contactName?.[0] || "A"}</span><span className="contact-copy"><strong>{contact.contactName}</strong><small>{contact.lastMessage?.message || "New conversation"}</small></span></button>)}</aside>
          <section className="business-chat-window">
            <header className="business-chat-window-header"><div className="contact-avatar large">{activeContact?.contactName?.[0] || "A"}</div><div><h2>{activeContact?.contactName || (recipientId ? "Applicant" : "Select a conversation")}</h2><small>{activeContact?.contactEmail || "Choose an applicant from your inbox"}</small></div></header>
            <div className="business-chat-messages" ref={messagesRef} onScroll={handleMessagesScroll}>{!recipientId ? <div className="empty-chat centered">Select a conversation to start messaging.</div> : messages.length === 0 ? <div className="empty-chat centered">No messages yet. Send the first reply.</div> : messages.map((message) => <div key={message.id} className={`chat-message-row ${String(message.source) === String(businessId) ? "mine" : "theirs"}`}><div className={`message-bubble ${String(message.source) === String(businessId) ? "mine" : "theirs"}`}><div>{message.message}</div><small>{new Date(message.timestamps).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small></div></div>)}<div ref={messagesEndRef} /></div>
            <form className="business-chat-composer" onSubmit={sendMessage}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder={recipientId ? "Write a reply..." : "Select a conversation first"} disabled={!recipientId || sending} /><button type="submit" disabled={!input.trim() || !recipientId || sending}>{sending ? "Sending..." : "Send"}</button></form>
          </section>
        </div>
      </div>
    </main>
  </>;
}
