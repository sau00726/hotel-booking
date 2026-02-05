// Booking Form Submit
let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let room = document.getElementById("room").value;
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;

    alert(
      "Booking Successful!\n\nName: " + name +
      "\nRoom: " + room +
      "\nCheck-in: " + checkin +
      "\nCheck-out: " + checkout +
      "\n\nThank you for choosing StayEase Hotel!"
    );

    bookingForm.reset();
  });
}


// Modal Booking Form Submit
let modalBookingForm = document.getElementById("modalBookingForm");

if (modalBookingForm) {
  modalBookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("✅ Booking Successful! Thank you for choosing StayEase Hotel.");

    modalBookingForm.reset();
  });
}


// Contact Form Submit
let contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Message Sent Successfully! Our team will contact you soon.");

    contactForm.reset();
  });
}


// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}


// Room Filter
function filterRooms() {
  let filter = document.getElementById("priceFilter").value;
  let rooms = document.querySelectorAll("#roomList .card");

  rooms.forEach(room => {
    if (filter === "all") {
      room.style.display = "block";
    } else {
      if (room.getAttribute("data-price") === filter) {
        room.style.display = "block";
      } else {
        room.style.display = "none";
      }
    }
  });
}


// Navbar Background Change on Scroll
window.addEventListener("scroll", function () {
  let navbar = document.querySelector(".custom-nav");

  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(0, 0, 0, 0.85)";
    } else {
      navbar.style.background = "rgba(0, 0, 0, 0.6)";
    }
  }
});
