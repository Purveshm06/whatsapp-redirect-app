function redirectWhatsApp() {
    const countryCode = document.getElementById("countryCode").value;
    const number = document.getElementById("phone").value.trim();

    if(number === ""){
        alert("Please enter a mobile number");
        return;
    }

    if(!/^\d{10}$/.test(number)){
        alert("Please enter a valid 10-digit number");
        return;
    }

    const fullPhoneNumber = `${countryCode}${number}`;

    // Seedhe open karne ki jagah tracking page par redirect karein
    window.location.href = `${window.location.origin}/redirect.html?phone=${fullPhoneNumber}`;
}
