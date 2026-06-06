function redirectWhatsApp() {

    const countryCode =
        document.getElementById("countryCode").value;

    const number =
        document.getElementById("phone").value.trim();

    if(number === ""){
        alert("Please enter a mobile number");
        return;
    }

    if(!/^\d{10}$/.test(number)){
        alert("Please enter a valid 10-digit number");
        return;
    }

    const url =
        `https://wa.me/${countryCode}${number}`;

    window.open(url, "_blank");
}