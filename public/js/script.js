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

  // 4. Wishlist Favorite Heart Toggle with LocalStorage & Dynamic Toast
  const wishlistKey = "wanderlust_wishlist_ids";
  let toastTimer = null;

  function showWishlistToast(message, isHearted) {
    const toast = document.getElementById("wishlistToast");
    if (!toast) return;
    toast.innerHTML = `<i class="fa-solid ${isHearted ? 'fa-heart text-danger' : 'fa-heart-crack text-secondary'}"></i> <span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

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
          showWishlistToast("Removed from wishlist", false);
        } else {
          currentWishlist.push(id);
          btn.classList.add("is-liked");
          btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
          showWishlistToast("Saved to your wishlist!", true);
        }
        localStorage.setItem(wishlistKey, JSON.stringify(currentWishlist));
      });
    });
  }
  initWishlist();

  // 5. Category Filters Left / Right Scroll Controls with Gradient Fades
  const scrollContainer = document.getElementById("filtersScrollContainer");
  const scrollLeftBtn = document.getElementById("filterScrollLeft");
  const scrollRightBtn = document.getElementById("filterScrollRight");
  const fadeLeft = document.getElementById("filtersFadeLeft");
  const fadeRight = document.getElementById("filtersFadeRight");

  function updateScrollButtons() {
    if (!scrollContainer) return;
    const scrollLeft = scrollContainer.scrollLeft;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    if (scrollLeftBtn) {
      if (scrollLeft > 15) {
        scrollLeftBtn.classList.add("is-visible");
        if (fadeLeft) fadeLeft.style.opacity = "1";
      } else {
        scrollLeftBtn.classList.remove("is-visible");
        if (fadeLeft) fadeLeft.style.opacity = "0";
      }
    }

    if (scrollRightBtn) {
      if (scrollLeft < maxScroll - 15) {
        scrollRightBtn.classList.remove("is-hidden");
        if (fadeRight) fadeRight.style.opacity = "1";
      } else {
        scrollRightBtn.classList.add("is-hidden");
        if (fadeRight) fadeRight.style.opacity = "0";
      }
    }
  }

  if (scrollContainer && scrollLeftBtn && scrollRightBtn) {
    scrollLeftBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({ left: -280, behavior: "smooth" });
    });

    scrollRightBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({ left: 280, behavior: "smooth" });
    });

    scrollContainer.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    setTimeout(updateScrollButtons, 50);
  }

  // 6. Interactive Map View Toggle with Mapbox & Price Markers (Airbnb style)
  const floatingMapBtn = document.getElementById("floatingMapBtn");
  const mapWrapper = document.getElementById("listingsMapWrapper");
  const gridContainer = document.getElementById("listingsGridContainer");
  const mapBtnText = document.getElementById("mapBtnText");
  const mapBtnIcon = document.getElementById("mapBtnIcon");
  let mapInstance = null;
  let mapMarkers = [];

  function toggleMapView() {
    if (!mapWrapper || !gridContainer) return;
    const isMapVisible = !mapWrapper.classList.contains("d-none");

    if (isMapVisible) {
      // Switch back to Grid View
      mapWrapper.classList.add("d-none");
      gridContainer.classList.remove("d-none");
      if (mapBtnText) mapBtnText.innerText = "Show Map";
      if (mapBtnIcon) mapBtnIcon.className = "fa-solid fa-map";
    } else {
      // Switch to Map View
      gridContainer.classList.add("d-none");
      mapWrapper.classList.remove("d-none");
      if (mapBtnText) mapBtnText.innerText = "Show List";
      if (mapBtnIcon) mapBtnIcon.className = "fa-solid fa-list-ul";

      if (!mapInstance) {
        loadAndInitMap();
      } else {
        setTimeout(() => mapInstance.resize(), 100);
      }
      window.scrollTo({ top: 100, behavior: "smooth" });
    }
  }

  function loadAndInitMap() {
    if (typeof mapboxgl === "undefined") {
      const cssLink = document.createElement("link");
      cssLink.rel = "stylesheet";
      cssLink.href = "https://api.mapbox.com/mapbox-gl-js/v3.15.0/mapbox-gl.css";
      document.head.appendChild(cssLink);

      const scriptTag = document.createElement("script");
      scriptTag.src = "https://api.mapbox.com/mapbox-gl-js/v3.15.0/mapbox-gl.js";
      scriptTag.onload = () => initMapboxListings();
      document.head.appendChild(scriptTag);
    } else {
      initMapboxListings();
    }
  }

  function initMapboxListings() {
    if (typeof mapboxToken === "undefined" || !mapboxToken || typeof listingsData === "undefined" || !listingsData.length) {
      return;
    }

    mapboxgl.accessToken = mapboxToken;

    const validCoords = listingsData
      .filter(l => l.geometry && Array.isArray(l.geometry.coordinates) && l.geometry.coordinates.length === 2)
      .map(l => l.geometry.coordinates);

    const defaultCenter = validCoords.length > 0 ? validCoords[0] : [77.2090, 28.6139];

    mapInstance = new mapboxgl.Map({
      container: "listingsMap",
      style: "mapbox://styles/mapbox/streets-v12",
      center: defaultCenter,
      zoom: validCoords.length > 1 ? 4 : 9
    });

    mapInstance.addControl(new mapboxgl.NavigationControl(), "top-right");

    renderMapMarkers();

    if (validCoords.length > 1) {
      const bounds = new mapboxgl.LngLatBounds();
      validCoords.forEach(coord => bounds.extend(coord));
      mapInstance.fitBounds(bounds, { padding: 60, maxZoom: 12 });
    }
  }

  function renderMapMarkers() {
    if (!mapInstance || typeof listingsData === "undefined") return;

    mapMarkers.forEach(m => m.remove());
    mapMarkers = [];

    const currentCurrency = localStorage.getItem("wanderlust_currency") || "INR";
    const config = rates[currentCurrency] || rates["INR"];
    const isTax = taxSwitch ? taxSwitch.checked : false;

    listingsData.forEach(listing => {
      if (!listing.geometry || !Array.isArray(listing.geometry.coordinates) || listing.geometry.coordinates.length !== 2) {
        return;
      }

      const basePrice = listing.price || 1000;
      const finalPrice = isTax ? Math.round(basePrice * 1.18 * config.rate) : Math.round(basePrice * config.rate);
      const priceText = `${config.symbol}${finalPrice.toLocaleString(config.locale)}`;

      const el = document.createElement("div");
      el.className = "mapbox-price-pill";
      el.innerHTML = priceText;

      const popupHtml = `
        <div class="map-popup-card">
          <img src="${listing.image || '/images/default.jpg'}" alt="${listing.title}">
          <div class="map-popup-body">
            <div class="map-popup-title">${listing.title}</div>
            <div class="map-popup-location">${listing.location}, ${listing.country}</div>
            <div class="map-popup-price">${priceText} <span style="font-size: 0.75rem; font-weight: normal; color: #64748b;">/ night</span></div>
            <a href="/listings/${listing._id}" class="map-popup-btn">Reserve Stay</a>
          </div>
        </div>
      `;

      const popup = new mapboxgl.Popup({ offset: 18, closeButton: false }).setHTML(popupHtml);

      const marker = new mapboxgl.Marker(el)
        .setLngLat(listing.geometry.coordinates)
        .setPopup(popup)
        .addTo(mapInstance);

      mapMarkers.push(marker);
    });
  }

  if (floatingMapBtn) {
    floatingMapBtn.addEventListener("click", toggleMapView);
  }

  // Update map markers if currency or tax switch changes
  window.addEventListener("currencyChanged", () => {
    if (mapInstance) renderMapMarkers();
  });
  if (taxSwitch) {
    taxSwitch.addEventListener("change", () => {
      if (mapInstance) renderMapMarkers();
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