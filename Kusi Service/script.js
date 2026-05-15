// Set minimum date to today
import truck from ".truck.png";

export default truck;

const dateInput = document.getElementById('moveDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

function handleBooking() {
  const name     = document.getElementById('clientName').value.trim();
  const phone    = document.getElementById('whatsappNum').value.trim();
  const pickup   = document.getElementById('pickupAddr').value.trim();
  const dropoff  = document.getElementById('dropoffAddr').value.trim();
  const date     = document.getElementById('moveDate').value;
  const time     = document.getElementById('moveTime').value;
  const items    = document.getElementById('itemsDesc').value.trim();

  if (!name || !phone || !pickup || !dropoff || !date) {
    alert('Please fill in all required fields (marked with *)');
    return;
  }

  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const message =
`🚛 *New Booking – Kusi Transport Service*

👤 *Client Name:* ${name}
📱 *WhatsApp:* ${phone}

📍 *Pickup Address:* ${pickup}
🏠 *Drop-off Address:* ${dropoff}

📅 *Moving Date:* ${formattedDate}${time  ? `\n⏰ *Preferred Time:* ${time}`  : ''}${items ? `\n📦 *Items:* ${items}` : ''}

_Sent from Kusi Transport Service website_`;

  const encodedMsg = encodeURIComponent(message);
  const waURL = `https://wa.me/message/2ZPV5INVG76PI1?text=${encodedMsg}`;

  // Open WhatsApp immediately with the booking message
  window.open(waURL, '_blank');

  // Also update the popup link and show confirmation
  document.getElementById('waLink').href = waURL;
  document.getElementById('successOverlay').classList.add('active');
}

function closeSuccess() {
  document.getElementById('successOverlay').classList.remove('active');
}

// Close overlay when clicking the dark backdrop
document.getElementById('successOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeSuccess();
});
