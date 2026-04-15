const parkingData = [
  { id: 1, status: "available", ev: false },
  { id: 2, status: "occupied", ev: false },
  { id: 3, status: "available", ev: true },
  { id: 4, status: "available", ev: false },
  { id: 5, status: "occupied", ev: true },
  { id: 6, status: "available", ev: false }
];

const container = document.getElementById("parkingContainer");
const availableSlotsDisplay = document.getElementById("availableSlots");
const totalSlotsDisplay = document.getElementById("totalSlots");
const toast = document.getElementById("toast");

function renderParking() {
  container.innerHTML = "";
  let availableCount = 0;

  parkingData.forEach((slot, index) => {
    if (slot.status === "available") availableCount++;

    const card = document.createElement("div");
    card.className = `card ${slot.status} ${slot.ev ? "ev" : ""}`;
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
      <h3>Slot ${slot.id}</h3>
      <p>Status: ${slot.status.toUpperCase()}</p>
      <p>${slot.ev ? "⚡ EV Charging Available" : "Regular Parking"}</p>
      
      <button class="book-btn" 
        ${slot.status === "occupied" ? "disabled" : ""} 
        onclick="bookSlot(${slot.id})">
        ${slot.status === "available" ? "Book Now" : "Occupied"}
      </button>

      <button class="nav-btn" onclick="navigateToSlot(${slot.id})">
        Navigate 📍
      </button>
    `;

    container.appendChild(card);
  });

  availableSlotsDisplay.textContent = availableCount;
  totalSlotsDisplay.textContent = parkingData.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

function bookSlot(id) {
  const slot = parkingData.find(s => s.id === id);

  if (slot.status === "available") {
    slot.status = "occupied";
    showToast(`✅ Slot ${id} booked!`);
    renderParking();
  }
}

function navigateToSlot(id) {
  showToast(`📍 Navigating to Slot ${id}...`);
}

renderParking();
