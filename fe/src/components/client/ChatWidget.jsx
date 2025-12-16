import { useState, useRef, useEffect } from "react";
import "./ChatWidget.css";

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [msg, setMsg] = useState("");
    const [chat, setChat] = useState([]);
    const chatBodyRef = useRef(null);

    // Auto scroll
    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [chat]);

    async function sendMessage() {
        if (!msg.trim()) return;

        const userMsg = { from: "user", text: msg };
        setChat(prev => [...prev, userMsg]);

        try {
            const res = await fetch(`http://127.0.0.1:3001/chats?message=${encodeURIComponent(msg)}`);
            const data = await res.json();

            const botMsg = {
                from: "bot",
                text: data?.response || data?.answer || data?.text || "..."
            };
            setChat(prev => [...prev, botMsg]);
        } catch (err) {
            setChat(prev => [...prev, { from: "bot", text: "Lỗi server" }]);
        }

        setMsg("");
    }

    return (
        <>
            {/* Floating Button */}
            <button className="chat-btn" onClick={() => setOpen(!open)}>
                💬
            </button>

            {/* Chat Box */}
            {open && (
                <div className="chat-box">
                    <div className="chat-header">Hỗ trợ trực tuyến</div>

                    <div className="chat-body" ref={chatBodyRef}>
                        {chat.map((c, i) => (
                            <div
                                key={i}
                                className={`msg ${c.from}`}
                                dangerouslySetInnerHTML={{
                                    __html: c.text.replace(/\n/g, "<br/>")
                                }}
                            />
                        ))}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            value={msg}
                            onChange={(e) => setMsg(e.target.value)}
                            placeholder="Nhập tin nhắn..."
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <button onClick={sendMessage}>Gửi</button>
                    </div>
                </div>
            )}
        </>
    );
}
