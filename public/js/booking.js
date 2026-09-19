document.addEventListener("DOMContentLoaded", () => {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    const numNightsSpan = document.getElementById("numNights");
    const subtotalAmountSpan = document.getElementById("subtotalAmount");
    const taxesAmountSpan = document.getElementById("taxesAmount");
    const grandTotalAmountSpan = document.getElementById("grandTotalAmount");
    const inputTotalPrice = document.getElementById("inputTotalPrice");
    const breakdownNightsLabel = document.getElementById("breakdownNightsLabel");
    const nightlyRateSpan = document.getElementById("nightlyRate");
    const availabilityBox = document.getElementById("availabilityBox");
    const availabilityIcon = document.getElementById("availabilityIcon");
    const availabilityText = document.getElementById("availabilityText");
    const reserveBtn = document.getElementById("reserveBtn");
    const bookingForm = document.getElementById("bookingForm");

    if (!checkInInput || !checkOutInput || !nightlyRateSpan) return;

    // Minimum dates setup
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(today.getDate() + 3);

    const formatDate = (date) => date.toISOString().split("T")[0];

    checkInInput.min = formatDate(today);
    if (!checkInInput.value) checkInInput.value = formatDate(tomorrow);

    checkOutInput.min = formatDate(tomorrow);
    if (!checkOutInput.value) checkOutInput.value = formatDate(dayAfterTomorrow);

    let checkTimer = null;

    // 1. Real-time Price Calculation
    function updateBookingCalculations() {
        const checkIn = new Date(checkInInput.value);
        const checkOut = new Date(checkOutInput.value);

        if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) return;

        // Ensure checkOut is at least 1 day after checkIn
        if (checkOut <= checkIn) {
            const nextDay = new Date(checkIn);
            nextDay.setDate(checkIn.getDate() + 1);
            checkOutInput.value = formatDate(nextDay);
            return updateBookingCalculations();
        }

        const diffTime = checkOut - checkIn;
        const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

        if (numNightsSpan) numNightsSpan.innerText = nights;

        // Active currency & conversion
        const currentCurrency = localStorage.getItem("wanderlust_currency") || "INR";
        const rates = {
            INR: { symbol: "₹", rate: 1 },
            USD: { symbol: "$", rate: 0.012 },
            EUR: { symbol: "€", rate: 0.011 },
            GBP: { symbol: "£", rate: 0.0095 },
            AED: { symbol: "AED ", rate: 0.044 },
            CAD: { symbol: "CA$", rate: 0.016 }
        };

        const config = rates[currentCurrency] || rates["INR"];
        const baseNightlyPrice = parseFloat(nightlyRateSpan.dataset.basePrice) || 1000;
        const convertedNightly = baseNightlyPrice * config.rate;

        const subtotal = convertedNightly * nights;
        const taxes = subtotal * 0.18;
        const grandTotal = subtotal + taxes;

        const formatCurr = (num) => `${config.symbol}${Math.round(num).toLocaleString()}`;

        if (breakdownNightsLabel) {
            breakdownNightsLabel.innerHTML = `${formatCurr(convertedNightly)} x <span id="numNights">${nights}</span> ${nights === 1 ? 'night' : 'nights'}`;
        }
        if (subtotalAmountSpan) subtotalAmountSpan.innerText = formatCurr(subtotal);
        if (taxesAmountSpan) taxesAmountSpan.innerText = formatCurr(taxes);
        if (grandTotalAmountSpan) grandTotalAmountSpan.innerText = formatCurr(grandTotal);

        // Store base INR total in hidden form input for database integrity
        if (inputTotalPrice) {
            inputTotalPrice.value = Math.round(baseNightlyPrice * nights * 1.18);
        }

        // Trigger real-time availability check
        debouncedCheckAvailability();
    }

    // 2. Real-time Live Availability Check against Backend API
    function checkLiveAvailability() {
        if (!availabilityBox || typeof listing === "undefined" || !listing._id) return;

        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;

        if (!checkIn || !checkOut) return;

        availabilityBox.className = "p-2 mb-3 rounded-3 text-center small fw-semibold bg-light border transition-all text-secondary";
        availabilityIcon.className = "fa-solid fa-spinner fa-spin me-1";
        availabilityText.innerText = "Checking dates availability...";

        fetch(`/bookings/api/availability/${listing._id}?checkIn=${checkIn}&checkOut=${checkOut}`)
            .then(res => res.json())
            .then(data => {
                if (data.available) {
                    availabilityBox.className = "p-2 mb-3 rounded-3 text-center small fw-semibold bg-success-subtle text-success border border-success-subtle transition-all";
                    availabilityIcon.className = "fa-solid fa-circle-check me-1 text-success";
                    availabilityText.innerText = data.message || "Dates available for instant booking!";
                    if (reserveBtn) {
                        reserveBtn.disabled = false;
                        reserveBtn.classList.remove("opacity-50");
                    }
                } else {
                    availabilityBox.className = "p-2 mb-3 rounded-3 text-center small fw-semibold bg-danger-subtle text-danger border border-danger-subtle transition-all";
                    availabilityIcon.className = "fa-solid fa-circle-xmark me-1 text-danger";
                    availabilityText.innerText = data.message || "Dates unavailable for this stay.";
                    if (reserveBtn) {
                        reserveBtn.disabled = true;
                        reserveBtn.classList.add("opacity-50");
                    }
                }
            })
            .catch(() => {
                availabilityBox.className = "p-2 mb-3 rounded-3 text-center small fw-semibold bg-light border text-muted";
                availabilityIcon.className = "fa-solid fa-calendar-check me-1 text-secondary";
                availabilityText.innerText = "Ready for instant booking";
                if (reserveBtn) {
                    reserveBtn.disabled = false;
                    reserveBtn.classList.remove("opacity-50");
                }
            });
    }

    function debouncedCheckAvailability() {
        clearTimeout(checkTimer);
        checkTimer = setTimeout(checkLiveAvailability, 300);
    }

    // Event listeners for real-time changes
    checkInInput.addEventListener("change", () => {
        const nextDay = new Date(checkInInput.value);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutInput.min = formatDate(nextDay);
        if (new Date(checkOutInput.value) <= new Date(checkInInput.value)) {
            checkOutInput.value = formatDate(nextDay);
        }
        updateBookingCalculations();
    });

    checkOutInput.addEventListener("change", updateBookingCalculations);

    window.addEventListener("currencyChanged", updateBookingCalculations);

    // Initial calculation and availability check on page load
    updateBookingCalculations();

    // 3. Instant reservation submission feedback
    if (bookingForm && reserveBtn) {
        bookingForm.addEventListener("submit", () => {
            reserveBtn.disabled = true;
            reserveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Confirming Reservation...';
        });
    }
});
