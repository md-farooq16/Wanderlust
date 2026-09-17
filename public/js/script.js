(() => {
  'use strict';

  // 1. Bootstrap Validation Starter
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  // 2. Tax Switch Toggle Logic
  const taxSwitch = document.getElementById("taxSwitch");
  if (taxSwitch) {
    taxSwitch.addEventListener("change", () => {
      const taxInfoList = document.querySelectorAll(".tax-info");
      for (let info of taxInfoList) {
        info.style.display = taxSwitch.checked ? "inline" : "none";
      }
    });
  }

  // 3. Multi-Currency Converter System
  const rates = {
    INR: { symbol: "₹", rate: 1, locale: "en-IN" },
    USD: { symbol: "$", rate: 0.012, locale: "en-US" },
    EUR: { symbol: "€", rate: 0.011, locale: "de-DE" },
    GBP: { symbol: "£", rate: 0.0095, locale: "en-GB" },
    AED: { symbol: "AED ", rate: 0.044, locale: "ar-AE" },
    CAD: { symbol: "CA$", rate: 0.016, locale: "en-CA" }
  };

  const currencySelector = document.getElementById("currencySelector");

  function applyCurrency(currencyCode) {
    const config = rates[currencyCode] || rates["INR"];
    localStorage.setItem("wanderlust_currency", currencyCode);

    if (currencySelector) {
      currencySelector.value = currencyCode;
    }

    // Update listings cards prices on index
    const priceElements = document.querySelectorAll(".price-val");
    priceElements.forEach(el => {
      const basePrice = parseFloat(el.dataset.basePrice);
      if (!isNaN(basePrice)) {
        const converted = Math.round(basePrice * config.rate);
        el.innerHTML = `${config.symbol}${converted.toLocaleString(config.locale)}`;
      }
    });

    // Update single listing show price
    const showPriceVal = document.querySelector(".show-price-val");
    if (showPriceVal) {
      const basePrice = parseFloat(showPriceVal.dataset.basePrice);
      if (!isNaN(basePrice)) {
        const converted = Math.round(basePrice * config.rate);
        showPriceVal.innerHTML = `${config.symbol}${converted.toLocaleString(config.locale)}`;
      }
    }

    // Update hidden currency input on booking form if present
    const inputCurrency = document.getElementById("inputCurrency");
    if (inputCurrency) {
      inputCurrency.value = currencyCode;
    }

    // Trigger event for booking page calculations
    window.dispatchEvent(new CustomEvent("currencyChanged", { detail: { currency: currencyCode, config } }));
  }

  if (currencySelector) {
    currencySelector.addEventListener("change", (e) => {
      applyCurrency(e.target.value);
    });

    // Initialize currency from localStorage or default to INR
    const savedCurrency = localStorage.getItem("wanderlust_currency") || "INR";
    applyCurrency(savedCurrency);
  }

  // 4. Near Me Geospatial Query Trigger (sub-10ms 2dsphere location search)
  const nearMeBtn = document.getElementById("nearMeBtn");
  if (nearMeBtn) {
    nearMeBtn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
      }
      const originalText = nearMeBtn.innerHTML;
      nearMeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
      nearMeBtn.disabled = true;

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          window.location.href = `/listings?lat=${lat}&lng=${lng}&distance=1000000`;
        },
        (err) => {
          alert("Location access was denied or unavailable. You can explore our curated destinations.");
          nearMeBtn.innerHTML = originalText;
          nearMeBtn.disabled = false;
        },
        { timeout: 10000 }
      );
    });
  }
})();