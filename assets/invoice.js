document.addEventListener("DOMContentLoaded", function () {
    const bookNowButtons = document.querySelectorAll(".book-now");
    const modal = document.getElementById("invoice-modal");
    const closeModalButton = modal.querySelector(".close-btn");
    const bookingIdSpan = document.getElementById("booking-id");
    const roomTypeSpan = document.getElementById("room-type");
    const roomPriceSpan = document.getElementById("room-price");

    // Generate a random booking ID
    const generateBookingId = () => Math.floor(Math.random() * 1000000);

    // Show the modal with invoice details
    const showInvoice = (roomType, price) => {
        bookingIdSpan.textContent = generateBookingId();
        roomTypeSpan.textContent = roomType;
        roomPriceSpan.textContent = price;
        modal.classList.remove("hidden");
    };

    // Add click event to all "Book Now" buttons
    bookNowButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const roomType = button.getAttribute("data-room");
            const price = button.getAttribute("data-price");
            showInvoice(roomType, price);
        });
    });

    // Close the modal
    closeModalButton.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    // Close the modal when clicking outside of it
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });
});
