if (typeof mapToken !== "undefined" && mapToken && document.getElementById("map")) {
    mapboxgl.accessToken = mapToken;

    const coordinates = (typeof listing !== "undefined" && listing && listing.geometry && listing.geometry.coordinates && listing.geometry.coordinates.length === 2)
        ? listing.geometry.coordinates
        : [77.2090, 28.6139];

    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: coordinates,
        zoom: 9,
    });

    const locationName = (typeof listing !== "undefined" && listing && listing.location) ? listing.location : "Location";

    new mapboxgl.Marker({ color: "red" })
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h6>${locationName}</h6><p>Exact location provided after booking</p>`)
        )
        .addTo(map);
}
