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

    if (!checkInInput || !checkOutInput || !nightlyRateSpan) return;

    // Set minimum check-in date to today
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(today.getDate() + 3);

    const formatDate = (date) => date.toISOString().split("T")[0];

    checkInInput.min = formatDate(today);
    checkInInput.value = formatDate(tomorrow);

    checkOutInput.min = formatDate(tomorrow);
    checkOutInput.value = formatDate(dayAfterTomorrow);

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

        // Get currently active currency & conversion rate from global converter
        const currentCurrency = localStorage.getItem("wanderlust_currency") || "INR";
        const rates = {
            INR: { symbol: "₹", rate: 1 },
            USD: { symbol: "$", rate: 0.012 },
            EUR: { symbol: "€", rate: 0.011 },
            GBP: { symbol: "£", rate: 0.0095 },
            AED: { symbol: "د.إ", rate: 0.044 },
            CAD: { symbol: "CA$", rate: 0.016 }
        };

        const config = rates[currentCurrency] || rates["INR"];
        const baseNightlyPrice = parseFloat(nightlyRateSpan.dataset.basePrice) || 1000;
        const convertedNightly = baseNightlyPrice * config.rate;

        const subtotal = convertedNightly * nights;
        const taxes = subtotal * 0.18;
        const grandTotal = subtotal + taxes;

        const formatCurr = (num) => {
            return `${config.symbol}${Math.round(num).toLocaleString()}`;
        };

        if (breakdownNightsLabel) {
            breakdownNightsLabel.innerHTML = `${formatCurr(convertedNightly)} x <span id="numNights">${nights}</span> ${nights === 1 ? 'night' : 'nights'}`;
        }
        if (subtotalAmountSpan) subtotalAmountSpan.innerText = formatCurr(subtotal);
        if (taxesAmountSpan) taxesAmountSpan.innerText = formatCurr(taxes);
        if (grandTotalAmountSpan) grandTotalAmountSpan.innerText = formatCurr(grandTotal);

        // Store base INR total in hidden form input for database persistence
        if (inputTotalPrice) {
            inputTotalPrice.value = Math.round(baseNightlyPrice * nights * 1.18);
        }
    }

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

    // Listen for currency changes
    window.addEventListener("currencyChanged", updateBookingCalculations);

    updateBookingCalculations();
});
