// Small enhancements for Kigali Booths
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


/* Event enquiries are prepared as a WhatsApp message.
   No customer information is stored on this website. */
const enquiryForm = document.querySelector("#event-enquiry-form");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(enquiryForm);
    const field = (name) => String(formData.get(name) || "").trim();

    const message = [
      "Hi KBooths! I'd like to enquire about an event.",
      "",
      "Event type: " + field("eventType"),
      "Event date: " + (field("eventDate") || "Not decided yet"),
      "Estimated number of guests: " + (field("guestCount") || "Not sure yet"),
      "",
      "Name: " + field("contactName"),
      "Phone / WhatsApp: " + field("contactPhone"),
      "Email: " + (field("contactEmail") || "Not provided"),
      "",
      "Additional details:",
      field("eventMessage") || "No additional details provided."
    ].join("\n");

    const whatsappUrl = "https://wa.me/250722936324?text=" + encodeURIComponent(message);
    window.location.href = whatsappUrl;
  });
}
