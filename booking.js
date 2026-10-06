document.addEventListener("DOMContentLoaded", () => {
  // DOM = the browser's live copy of your page. This event fires when it's ready,
  // so getElementById can actually find the elements.
  const bookingForm = document.getElementById("bookingForm");
  const pageBooking = document.getElementById("page-booking");
  const pageConfirmation = document.getElementById("page-confirmation");
  const backBtn = document.getElementById("backToBookingBtn");
  // const = these names can't be pointed at something else.
  // We use them to find and edit page elements by their id.

  
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  // CHANGED (new): one helper instead of repeating the same 4 lines twice.
  function showPage(show, hide) {
    hide.classList.remove("active-page");
    hide.classList.add("hidden-page");
    show.classList.remove("hidden-page");
    show.classList.add("active-page");
  }

 
  function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault(); // stops the browser's default reload of the page on submit

      const selectedSeats = document.querySelectorAll('input[name="seats"]:checked');
      if (selectedSeats.length === 0) {
        alert("Please select at least one seat before confirming your booking.");
        return; // stop the function here, nothing below runs
      }

      const name = document.getElementById("fullname").value;
      const email = document.getElementById("email").value;
      const date = document.getElementById("booking-date").value;
      const slot = document.getElementById("time-slot").value;

      
      const price = document.getElementById("totalPrice").innerText;

      
      const seatValues = Array.from(selectedSeats).map(s => s.value); // e.g. ["A1", "A2"]
      const seats = seatValues.join(", "); // one string: "A1, A2"

      
      for (const seat of seatValues) {
        // .some() = true if at least one saved booking matches all three things
        const alreadyBooked = bookings.some(
          b => b.date === date && b.slot === slot && b.seat === seat
        );
        if (alreadyBooked) {
          alert(`Seat ${seat} is already booked for that date and slot.`);
          return; // stop here, nothing gets saved or confirmed
        }
      }

      
      seatValues.forEach(seat => {
        bookings.push({ date: date, slot: slot, seat: seat });
      });
      localStorage.setItem("bookings", JSON.stringify(bookings));

      const receiptContainer = document.getElementById("ticketReceiptContent");
      if (receiptContainer) {
        
        receiptContainer.innerHTML = `
          <div class="receipt-row"><span>Name:</span> <strong>${escapeHTML(name)}</strong></div>
          <div class="receipt-row"><span>Email:</span> <strong>${escapeHTML(email)}</strong></div>
          <div class="receipt-row"><span>Date & Slot:</span> <strong>${date} (${slot})</strong></div>
          <div class="receipt-row"><span>Seats:</span> <strong>${seats}</strong></div>
          <hr style="margin: 10px 0; border: 0; border-top: 1px dashed #ccc;">
          <div class="receipt-row"><span>Total Paid:</span> <strong style="color: #22c55e;">${price}</strong></div>
        `;
      }

      
      showPage(pageConfirmation, pageBooking);
    });
  }

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      bookingForm.reset();
      document.getElementById("selectedCount").innerText = "None";
      document.getElementById("totalPrice").innerText = "$0.00";

     
      showPage(pageBooking, pageConfirmation);
    });
  }
});