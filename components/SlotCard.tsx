"use client";

import { useRouter } from "next/navigation";

export default function SlotCard({ slot }: any) {
  const router = useRouter();

  const remaining = 4 - (slot.reservedCount || 0);
  const full = remaining <= 0;

  return (
    <div className="border p-4 rounded-lg space-y-2">
      <h2 className="font-bold">{slot.professor}</h2>
      <p>{slot.subject}</p>

      <p>
        {slot.start_time} → {slot.end_time}
      </p>

      <p>
        Places: {slot.reservedCount}/4
      </p>

      {full ? (
        <button className="bg-gray-400 px-3 py-1 rounded">
          Full
        </button>
      ) : (
        <button
          onClick={() => router.push(`/reserve?slotId=${slot.id}`)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Reserve
        </button>
      )}
    </div>
  );
}