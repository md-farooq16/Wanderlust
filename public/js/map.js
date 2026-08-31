if (typeof mapboxgl !== "undefined" && typeof mapToken !== "undefined" && mapToken && mapToken !== "") {
    try {
        mapboxgl.accessToken = mapToken;
        
        const coordinates = (listing && listing.geometry && listing.geometry.coordinates && listing.geometry.coordinates.length === 2)
            ? listing.geometry.coordinates
            : [77.2090, 28.6139];

        const map = new mapboxgl.Map({
            container: "map",
            style: "mapbox://styles/mapbox/streets-v12",
            center: coordinates,
            zoom: 9,
        });

        // Add navigation controls (zoom in / out)
        map.addControl(new mapboxgl.NavigationControl());

        new mapboxgl.Marker({ color: "#fe424d" })
            .setLngLat(coordinates)
            .setPopup(
                new mapboxgl.Popup({ offset: 25 })
                    .setHTML(`
                        <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 4px;">
                            <h6 style="margin: 0; font-weight: 700; color: #222;">${listing.title || listing.location}</h6>
                            <p style="margin: 4px 0 0; font-size: 0.85rem; color: #717171;">Exact location provided after booking confirmation</p>
                        </div>
                    `)
            )
            .addTo(map);
    } catch (err) {
        console.warn("Mapbox initialization notice:", err.message);
        const mapContainer = document.getElementById("map");
        if (mapContainer) {
            mapContainer.innerHTML = `
                <div class="d-flex flex-column align-items-center justify-content-center h-100 bg-light text-muted p-4 text-center">
                    <i class="fa-solid fa-map-location-dot fa-2x mb-2 text-danger"></i>
                    <h6 class="fw-bold">${listing.location}, ${listing.country}</h6>
                    <small>Exact location coordinates mapped for this stay</small>
                </div>
            `;
        }
    }
} else {
    const mapContainer = document.getElementById("map");
    if (mapContainer) {
        mapContainer.innerHTML = `
            <div class="d-flex flex-column align-items-center justify-content-center h-100 bg-light text-muted p-4 text-center">
                <i class="fa-solid fa-map-location-dot fa-2x mb-2 text-danger"></i>
                <h6 class="fw-bold">${listing.location}, ${listing.country}</h6>
                <small>Exact location coordinates mapped for this stay</small>
            </div>
        `;
    }
}
