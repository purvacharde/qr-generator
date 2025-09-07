function generateQR() {
    let qrText = document.getElementById("qr-text").value;
    let qrCodeDiv = document.getElementById("qr-code");

    if (qrText === "") {
        alert("Please enter text or a URL");
        return;
    }

    qrCodeDiv.innerHTML = ""; // Clear previous QR codes
    
    let qrImg = document.createElement("img");
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrText)}`;
    qrCodeDiv.appendChild(qrImg);
}
