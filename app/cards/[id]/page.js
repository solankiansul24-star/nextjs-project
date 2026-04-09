"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useParams } from "next/navigation";

import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";



export default function CardDetail() {

  const params = useParams();
  const id = params.id;

  const [card, setCard] = useState(null);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {

    const fetchCard = async () => {

      const docRef = doc(db, "cards", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setCard(docSnap.data());
      }

    };

    if (id) fetchCard();

  }, [id]);

 const handleSend = async () => {

  if (!email) {
    alert("Please enter recipient email");
    return;
  }

  try {

    setLoading(true);

    const slug = crypto.randomUUID();

    await addDoc(collection(db, "messages"), {
      cardId: id,
      recipient: email,
      message: message,
      slug: slug,
      createdAt: Date.now()
    });

    router.push(`/view/${slug}`);

  } catch (error) {

    alert("Something went wrong");

  } finally {

    setLoading(false);

  }

};


  if (!card) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Video */}
        <div className="bg-black flex items-center justify-center">

          <video
            src={card.videoUrl}
            controls
            className="w-full h-full object-cover"
          />

        </div>

        {/* Right Content */}
        <div className="p-10 flex flex-col justify-center">

          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {card.title}
          </h1>

          <div className="space-y-4">

            <input
              type="email"
              placeholder="Recipient Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <textarea
              placeholder="Write your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

          <button
            onClick={handleSend}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Card"}
          </button>

          </div>

        </div>

      </div>

    </div>
  );
}