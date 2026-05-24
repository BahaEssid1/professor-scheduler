"use client";

import { useState } from "react";

type Props = {
  onSubmit: (name: string, phone: string) => void;
};

export default function ReservationForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="space-y-3 border p-4 rounded-lg">
      <h2 className="font-bold text-lg">Reserve Your Place</h2>

      <input
        className="border p-2 w-full"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button
        onClick={() => onSubmit(name, phone)}
        className="bg-green-500 text-white px-4 py-2 rounded w-full"
      >
        Confirm Reservation
      </button>
    </div>
  );
}