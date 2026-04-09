"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function SendCardModal({ open, setOpen, cardId }) {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter();

  const handleSend = async () => {

    const slug = crypto.randomUUID();

    await addDoc(collection(db, "messages"), {
      cardId: cardId,
      recipient: email,
      message: message,
      slug: slug,
      createdAt: Date.now()
    });

    router.push(`/view/${slug}`);

  };

  if (!open) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>

      <div style={{
        background: "white",
        padding: 30,
        borderRadius: 10,
        width: 400
      }}>

        <h2>Send This Card</h2>

        <input
          placeholder="Recipient Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button onClick={handleSend} style={{ marginRight: 10 }}>
          Send
        </button>

        <button onClick={() => setOpen(false)}>
          Cancel
        </button>

      </div>
    </div>
  );
}