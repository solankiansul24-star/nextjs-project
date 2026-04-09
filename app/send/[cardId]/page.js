"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";


export default function SendCard({ params }) {

  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");

  const router = useRouter();

  const handleSend = async () => {

    const slug = crypto.randomUUID();

    await addDoc(collection(db, "messages"), {
      cardId: params.cardId,
      message: message,
      recipient: email,
      slug: slug,
      createdAt: Date.now()
    });

    router.push(`/view/${slug}`);
  };

  return (
    <div style={{ padding: 40 }}>

      <h1>Send Card</h1>

      <input
        placeholder="Recipient Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Your Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSend}>
        Send Card
      </button>

    </div>
  );
}