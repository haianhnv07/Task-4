function showQR(name, date) {
    document.getElementById("qrModal").style.display = "block";

    document.getElementById("eventTitle").innerText = name;
    document.getElementById("eventDate").innerText = date;

    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    const baseURL = "https://docs.google.com/forms/d/e/1FAIpQLSetm7_2_iy-K8-zlhD9qZ6OUkdHCHMKsXOm8DkGuNe9mZ7aiA/viewform?usp=publish-editor";

    const fullURL = baseURL + "?entry.111111=" + encodeURIComponent(name);

    new QRCode(qrContainer, {
        text: fullURL,
        width: 200,
        height: 200
    });
}

function closeQR() {
    document.getElementById("qrModal").style.display = "none";
}