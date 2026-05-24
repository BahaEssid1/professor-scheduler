"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSearchParams } from "next/navigation";

export default function AdminPage() {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");

  const [slots, setSlots] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);

  const [form, setForm] = useState({
    professor: "",
    subject: "",
    start_time: "",
    end_time: "",
    max_students: 4,
  });

  // 🔐 SECURITY CHECK
  if (key !== "1234") {
    return (
      <div className="p-10 text-center text-red-500 font-bold text-xl">
        ❌ Unauthorized Access
      </div>
    );
  }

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

  async function createSlot() {
    if (!form.professor || !form.subject) {
      alert("Fill all fields");
      return;
    }

    await supabase.from("slots").insert(form);

    setForm({
      professor: "",
      subject: "",
      start_time: "",
      end_time: "",
      max_students: 4,
    });

    fetchData();
  }

  async function deleteSlot(id: number) {
    await supabase.from("slots").delete().eq("id", id);
    await supabase.from("reservations").delete().eq("slot_id", id);

    fetchData();
  }

  async function removeStudent(slotId: number, phone: string) {
    await supabase
      .from("reservations")
      .delete()
      .eq("slot_id", slotId)
      .eq("phone", phone);

    fetchData();
  }

  function getCount(slotId: number) {
    return reservations.filter((r) => r.slot_id === slotId).length;
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">🧑‍🏫 Professor Dashboard</h1>

      {/* CREATE SLOT */}
      <div className="border p-4 rounded-lg space-y-2">
        <h2 className="font-bold text-lg">Create New Slot</h2>

        <input
          className="border p-2 w-full"
          placeholder="Professor name"
          value={form.professor}
          onChange={(e) =>
            setForm({ ...form, professor: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Subject"
          value={form.subject}
          onChange={(e) =>
            setForm({ ...form, subject: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Start time (08:00)"
          value={form.start_time}
          onChange={(e) =>
            setForm({ ...form, start_time: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="End time (09:00)"
          value={form.end_time}
          onChange={(e) =>
            setForm({ ...form, end_time: e.target.value })
          }
        />

        <input
          type="number"
          className="border p-2 w-full"
          placeholder="Max students"
          value={form.max_students}
          onChange={(e) =>
            setForm({
              ...form,
              max_students: Number(e.target.value),
            })
          }
        />

        <button
          onClick={createSlot}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          ➕ Create Slot
        </button>
      </div>

      {/* SLOTS LIST */}
      <div className="space-y-6">
        {slots.map((slot) => {
          const count = getCount(slot.id);

          return (
            <div
              key={slot.id}
              className="border p-4 rounded-lg bg-gray-50"
            >
              {/* SLOT INFO */}
              <div className="flex justify-between items-center text-black">
                <div>
                  <p className="font-bold text-lg">
                    {slot.professor} - {slot.subject}
                  </p>

                  <p>
                    {slot.start_time} → {slot.end_time}
                  </p>

                  <p>
                    Students: {count}/{slot.max_students || 4}
                  </p>
                </div>

                <button
                  onClick={() => deleteSlot(slot.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete Slot
                </button>
              </div>

              {/* STUDENTS LIST */}
              <div className="mt-4 text-black">
                <h3 className="font-semibold">Students:</h3>

                {reservations
                  .filter((r) => r.slot_id === slot.id)
                  .map((student) => (
                    <div
                      key={student.id}
                      className="flex justify-between border p-2 mt-2 rounded"
                    >
                      <span>
                        {student.student_name} ({student.phone})
                      </span>

                      <button
                        onClick={() =>
                          removeStudent(slot.id, student.phone)
                        }
                        className="bg-red-400 text-white px-2 py-1 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  ))}

                {count === 0 && (
                  <p className="text-gray-500 mt-2">
                    No students yet
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}