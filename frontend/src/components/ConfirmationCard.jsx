export default function ConfirmationCard({ booking, show, onClose }) {
  return (
    <section className="mt-8 rounded-lg border border-amber-500/30 bg-stone-800 p-6">
      <h2 className="text-2xl font-semibold text-amber-400">The booking is confirmed!</h2>
      <p className="mt-4 text-stone-300">
        Date and time:{" "}
        {new Date(show.startTime).toLocaleString("sv-SE", {
          dateStyle: "long",
          timeStyle: "short",
        })}
      </p>
      <p className="mt-2 text-stone-300">
        E-mail: {booking.customerEmail}
      </p>
      <p className="mt-2 text-stone-300">
        Number of seats: {booking.selectedSeats.length}
      </p>
      <p className="mt-2 text-stone-300">
        Seats: {booking.selectedSeats.join(", ")}
      </p>
      <p className="mt-2 text-lg font-semibold text-stone-100">
        Price: {booking.totalPrice} kr
      </p>

      <button
        type="button"
        onClick={onClose}
        className="mt-5 rounded-md bg-amber-500 px-5 py-2 font-semibold text-stone-950 hover:bg-amber-400"
      >
        Close
      </button>
    </section>
  );
}