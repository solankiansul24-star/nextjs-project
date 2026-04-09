"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc
} from "firebase/firestore";
import { useParams } from "next/navigation";

export default function ViewCard() {

  const params = useParams();
  const slug = params.slug;

  const [data, setData] = useState(null);

  useEffect(() => {

    const fetchData = async () => {

      const q = query(
        collection(db, "messages"),
        where("slug", "==", slug)
      );

      const snapshot = await getDocs(q);

      snapshot.forEach(async (item) => {

        const messageData = item.data();

        const cardRef = doc(db, "cards", messageData.cardId);
        const cardSnap = await getDoc(cardRef);

        if (cardSnap.exists()) {

          setData({
            ...messageData,
            card: cardSnap.data()
          });

        }

      });

    };

    if (slug) fetchData();

  }, [slug]);

  if (!data) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-900 to-black p-4">

      <div className="w-[360px] overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Video */}
        <div className="relative aspect-[9/16] bg-black">
          <video
            src={data.card.videoUrl}
            controls
            className="h-full w-full object-cover"
          />
        </div>

        {/* Message */}
        <div className="p-6 text-center">

          <h3 className="mb-2 text-xl font-semibold text-gray-800">
            {data.card.title}
          </h3>

          <p className="text-gray-600">
            {data.message}
          </p>

        </div>

      </div>

    </div>
  );
}