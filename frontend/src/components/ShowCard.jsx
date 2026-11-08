import { useState } from "react";
import BookingForm from "./BookingForm.jsx";

export default function ShowCard({ show, onBookingSuccess }) {

  const [isSelected, setIsSelected] = useState(false);

  return (
    <article className="mt-6 rounded-lg bg-stone-900 p-5">

      <button
        type="button"
        onClick={() => setIsSelected(!isSelected)}
        className="text-lg font-semibold text-amber-400 hover:text-amber-300 cursor-pointer">
        {new Date(show.startTime).toLocaleString("sv-SE", {
          dateStyle: "long",
          timeStyle: "short",
        })}
      </button>

      <p className="mt-2 text-stone-300">
        Auditorium {show.roomNumber}
      </p>

      <p className="mt-1 text-sm text-stone-400">
        {show.pricePerSeat} SEK · {show.availableSeats.length} seats available
      </p>

      {isSelected && (
        <BookingForm
          show={show}
          onBookingSuccess={onBookingSuccess}
        />
      )}
    </article>
  );

}