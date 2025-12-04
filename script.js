// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Booking form -> WhatsApp
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service) {
      alert("Please fill in your name, phone number and service.");
      return;
    }

    const text = `
Hi Dr Nandi's team, I'd like to book an appointment.

Name: ${name}
Mobile/WhatsApp: ${phone}
Email: ${email || "Not provided"}
Treatment: ${service}
Preferred date: ${date || "Any available date"}
Additional notes: ${message || "None"}`;

    const encoded = encodeURIComponent(text);
    const whatsappNumber = "27767028442"; // +27 76 702 8442
    const url = `https://wa.me/${whatsappNumber}?text=${encoded}`;

    window.open(url, "_blank");
  });
});
