"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import Link from "next/link";



export default function CardsPage() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchCards = async () => {
      const querySnapshot = await getDocs(collection(db, "cards"));

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCards(data);
    };

    fetchCards();
  }, []);

  return (
    <section className="max-w-7xl mx-auto pt-7">
      <h1>Video Cards</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {cards.map((card) => (
        <Link href={`/cards/${card.id}`} key={card.id}>
            <div
            style={{
                border: "1px solid #ddd",
                padding: 20,
                borderRadius: 10,
                cursor: "pointer"
            }}
            >
            <img src={card.thumbnail} width="100%" />

            <h3>{card.title}</h3>
            </div>
        </Link>
        ))}
      </div>
    </section>
  );
}