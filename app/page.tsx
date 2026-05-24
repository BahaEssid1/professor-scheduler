"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [slots, setSlots] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const { data: slotsData } = await supabase.from("slots").select("*");
    const { data: resData } = await supabase
      .from("reservations")
      .select("*");

    setSlots(slotsData || []);
    setReservations(resData || []);
  }

  function getCount(slotId: any) {
    return reservations.filter((r) => r.slot_id === slotId).length;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        📅 Professor Schedule
      </h1>

      {/* TIMETABLE GRID */}
      <div className="grid grid-cols-5 gap-4">
        {slots.map((slot) => {
          const count = getCount(slot.id);
          const full = count >= 4;

          return (
            <div
              key={slot.id}
              className={`
                border rounded-xl p-4 shadow-md transition
                ${full ? "bg-red-200" : "bg-green-100 hover:scale-105"}
              `}
            >
              <div className="text-sm text-black">
                {slot.professor}
              </div>

              <div className="font-bold text-lg text-black">
                {slot.start_time}
              </div>

              <div className="text-sm mb-2 text-black">
                → {slot.end_time}
              </div>

              <div className="text-sm text-black">
                {count}/4 students
              </div>

              <button
                disabled={full}
                onClick={() =>
                  router.push(`/reserve?slotId=${slot.id}`)
                }
                className={`
                  mt-3 w-full py-1 rounded text-black
                  ${full ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"}
                `}
              >
                {full ? "Full" : "Reserve"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}