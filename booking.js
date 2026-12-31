function calculateTotal() {
  let total = 0;
  let selectedSeats = [];

  // Add checked seats cost
  document.querySelectorAll('input[name="seats"]:checked').forEach(seat => {
    total += parseFloat(seat.getAttribute('data-price'));
    selectedSeats.push(seat.value);
  });

  // Add checked snacks cost
  document.querySelectorAll('input[name="snacks"]:checked').forEach(snack => {
    total += parseFloat(snack.getAttribute('data-price'));
  });

  // Update Live Display
  document.getElementById('summary-seats-text').innerText = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
  document.getElementById('summary-total-text').innerText = `$${total.toFixed(2)}`;
}

function handleFormSubmit(event) {
  event.preventDefault();

  // Retrieve values from form
  const name = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const date = document.getElementById('booking-date').value;
  const slot = document.getElementById('time-slot').value;

  let seats = [];
  document.querySelectorAll('input[name="seats"]:checked').forEach(s => seats.push(s.value));

  // A booking needs at least one seat
  if (seats.length === 0) {
    alert('Please select at least one seat.');
    return;
  }

  let snacks = [];
  document.querySelectorAll('input[name="snacks"]:checked').forEach(sn => snacks.push(sn.value));

  const totalText = document.getElementById('summary-total-text').innerText;

  // Populate Page 2 Receipt
  document.getElementById('rec-name').innerText = name;
  document.getElementById('rec-email').innerText = email;
  document.getElementById('rec-slot').innerText = `${date} (${slot})`;
  document.getElementById('rec-seats').innerText = seats.join(', ');
  document.getElementById('rec-snacks').innerText = snacks.length > 0 ? snacks.join(', ') : 'None';
  document.getElementById('rec-total').innerText = totalText;

  // Switch Page View
  document.getElementById('page-1').classList.remove('active');
  document.getElementById('page-2').classList.add('active');
  window.scrollTo(0, 0);
}

function resetForm() {
  document.getElementById('bookingForm').reset();
  calculateTotal();
  document.getElementById('page-2').classList.remove('active');
  document.getElementById('page-1').classList.add('active');
  window.scrollTo(0, 0);
}
