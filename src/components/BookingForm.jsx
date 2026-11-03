import { useState } from "react";
import ConfirmationCard from "./ConfirmationCard.jsx";

export default function BookingForm({ show, onBookingSuccess }) {

  const [email, setEmail] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booking, setBooking] = useState(null);
  const [bookingError, setBookingError] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);


  function handleSubmit(event) {
    event.preventDefault();

    const booking = {
      bookingTime: new Date().toISOString(),
      email: email,
      show: show._id,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * show.pricePerSeat,
    };

    fetch("https://cinema-api.henrybergstrom.com/api/v1/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Bokningen kunde inte genomföras.");
        }
        return response.json();
      })
      .then((result) => {
        setBooking(result);
        setShowConfirmation(true);
        onBookingSuccess();
      })
      .catch((error) => {
        console.error(error);
        setBookingError(error.message);
      });
  }

  const allSeats = [...show.availableSeats, ...show.bookedSeats];

  const rows = {};

  allSeats.forEach((seat) => {
    const row = seat[0];

    if (!rows[row]) {
      rows[row] = [];
    }

    rows[row].push(seat);
  });

  Object.values(rows).forEach((seats) => {
    seats.sort((a, b) => {
      return Number(a.slice(1)) - Number(b.slice(1));
    });
  });

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 rounded-lg bg-[#b6172c]/20 p-5">
        <h3 className="text-xl font-semibold text-stone-100">Book a seat</h3>

        <p>Price per seat: {show.pricePerSeat} SEK</p>

        <label className="mt-4 block text-sm text-stone-300">
          E-mail:
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
            required
            className="mt-1 block w-full rounded-md bg-stone-700 px-3 py-2 text-stone-100"
          />
        </label>

        <fieldset className="mt-6 rounded-md border border-stone-600 p-2 sm:p-4">
          <legend className="px-2 text-sm font-semibold text-stone-200">Choose seat</legend>

          {Object.entries(rows).map(([row, seats]) => (
            <div key={row} className="mb-4 flex w-full justify-center gap-1 sm:gap-2">
              {seats.map((seat) => {
                const isBooked = show.bookedSeats.includes(seat);
                const isSelected = selectedSeats.includes(seat);

                return (
                  <button
                    key={seat}
                    type="button"
                    disabled={isBooked}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedSeats(
                          selectedSeats.filter((selectedSeat) => selectedSeat !== seat)
                        );
                      } else {
                        setSelectedSeats([...selectedSeats, seat]);
                      }
                    }}
                    className={`h-9 min-w-0 flex-1 sm:h-10 sm:w-12 rounded-t-lg text-sm text-stone-100 ${isBooked
                      ? "bg-stone-700 text-stone-500 cursor-not-allowed"
                      : isSelected
                        ? "bg-amber-500 text-stone-950"
                        : "bg-[#b6172c]/40"
                      }`}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          ))}
        </fieldset>

        <p className="mt-4 text-sm text-stone-400">
          Number of seats: {selectedSeats.length}
        </p>

        <p className="mt-1 text-lg font-semibold text-amber-400">
          Total price: {selectedSeats.length * show.pricePerSeat} SEK
        </p>

        {bookingError && <p>{bookingError}</p>}

        <button
          className="mt-5 rounded-md bg-amber-500 px-5 py-2 font-semibold text-stone-950 hover:bg-amber-400"
          disabled={selectedSeats.length === 0}
        >
          Book
        </button>
      </form >

      {booking && showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <ConfirmationCard
            booking={booking}
            show={show}
            onClose={() => setShowConfirmation(false)}
          />
        </div>
      )}
    </>
  );
}