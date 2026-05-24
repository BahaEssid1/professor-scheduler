"use client";

import { useSearchParams, useRouter } from "next/navigation";
import ReservationForm from "@/components/ReservationForm";
import { supabase } from "@/lib/supabase";

export default function ReservePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const slotId = searchParams.get("slotId");

  // MAIN RESERVATION FUNCTION
  async function handleReserve(name: string, phone: string) {
    if (!slotId) {
      alert("No slot selected");
      return;
    }

    if (!name || !phone) {
      alert("Please fill all fields");
      return;
    }

    // STEP 1 — prevent same phone booking twice
    const { data: existing } = await supabase
      .from("reservations")
      .select("*")
      .eq("phone", phone);

    if (existing && existing.length > 0) {
      alert("You already reserved a slot");
      return;
    }

    // STEP 2 — check slot capacity (max 4)
    const { data: slotReservations } = await supabase
      .from("reservations")
      .select("*")
      .eq("slot_id", slotId);

    const count = slotReservations?.length || 0;

    if (count >= 4) {
      alert("Slot Full");
      return;
    }

    // STEP 3 — insert reservation
    const { error } = await supabase.from("reservations").insert({
      student_name: name,
      phone: phone,
      slot_id: slotId,
    });

    if (error) {
      console.error(error);
      alert("Error while reserving");
      return;
    }

    alert("Reservation successful!");
    router.push("/");
  }

  return (
    <div className="p-6 max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">
        Reserve Your Slot
      </h1>

      {!slotId ? (
        <p className="text-red-500 text-center">
          No slot selected. Go back and choose a slot.
        </p>
      ) : (
        <ReservationForm onSubmit={handleReserve} />
      )}
    </div>
  );
}