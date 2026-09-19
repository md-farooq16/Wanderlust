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

  // 2. Real-time Tax Switch Toggle Logic (Calculates true price with 18% GST)
  const taxSwitch = document.getElementById("taxSwitch");
  if (taxSwitch) {
    taxSwitch.addEventListener("change", () => {
      const isTax = taxSwitch.checked;
      const currentCurrency = localStorage.getItem("wanderlust_currency") || "INR";
      const config = rates[currentCurrency] || rates["INR"];

      document.querySelectorAll(".price-val").forEach(el => {
        const basePrice = parseFloat(el.dataset.basePrice);
        if (!isNaN(basePrice)) {
          const finalNum = isTax ? Math.round(basePrice * 1.18 * config.rate) : Math.round(basePrice * config.rate);
          el.innerHTML = `${config.symbol}${finalNum.toLocaleString(config.locale)}`;
        }
      });

      const taxInfoList = document.querySelectorAll(".tax-info");
      for (let info of taxInfoList) {
        info.style.display = isTax ? "inline" : "none";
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

    const isTax = taxSwitch ? taxSwitch.checked : false;

    // Update listings cards prices on index in real-time
    const priceElements = document.querySelectorAll(".price-val");
    priceElements.forEach(el => {
      const basePrice = parseFloat(el.dataset.basePrice);
      if (!isNaN(basePrice)) {
        const finalNum = isTax ? Math.round(basePrice * 1.18 * config.rate) : Math.round(basePrice * config.rate);
        el.innerHTML = `${config.symbol}${finalNum.toLocaleString(config.locale)}`;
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

  // 4. Wishlist Favorite Heart Toggle with LocalStorage
  const wishlistKey = "wanderlust_wishlist_ids";
  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(wishlistKey)) || [];
    } catch (e) {
      return [];
    }
  }

  function initWishlist() {
    const savedIds = getWishlist();
    const heartButtons = document.querySelectorAll(".wishlist-heart-btn");

    heartButtons.forEach(btn => {
      const id = btn.dataset.id;
      if (savedIds.includes(id)) {
        btn.classList.add("is-liked");
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      } else {
        btn.classList.remove("is-liked");
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
      }

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        let currentWishlist = getWishlist();
        if (currentWishlist.includes(id)) {
          currentWishlist = currentWishlist.filter(item => item !== id);
          btn.classList.remove("is-liked");
          btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
        } else {
          currentWishlist.push(id);
          btn.classList.add("is-liked");
          btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
        }
        localStorage.setItem(wishlistKey, JSON.stringify(currentWishlist));
      });
    });
  }
  initWishlist();

  // 5. Category Filters Left / Right Scroll Controls
  const scrollContainer = document.getElementById("filtersScrollContainer");
  const scrollLeftBtn = document.getElementById("filterScrollLeft");
  const scrollRightBtn = document.getElementById("filterScrollRight");

  if (scrollContainer && scrollLeftBtn && scrollRightBtn) {
    scrollLeftBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({ left: -260, behavior: "smooth" });
    });

    scrollRightBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({ left: 260, behavior: "smooth" });
    });
  }

  // 6. Floating Map / List Toggle Button
  const floatingMapBtn = document.getElementById("floatingMapBtn");
  if (floatingMapBtn) {
    floatingMapBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const firstCard = document.querySelector(".listing-card");
      if (firstCard) {
        firstCard.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // 7. Near Me Geospatial Query Trigger (sub-10ms 2dsphere location search)
  const nearMeBtn = document.getElementById("nearMeBtn");
  if (nearMeBtn) {
    nearMeBtn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
      }
      const originalHtml = nearMeBtn.innerHTML;
      nearMeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
      nearMeBtn.disabled = true;

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          window.location.href = `/listings?lat=${lat}&lng=${lng}&distance=1000000`;
        },
        (err) => {
          alert("Location access was denied or unavailable. You can explore all curated stays.");
          nearMeBtn.innerHTML = originalHtml;
          nearMeBtn.disabled = false;
        },
        { timeout: 10000 }
      );
    });
  }
})();