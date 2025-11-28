function checkPremium() {
    const password = document.getElementById('premiumPass').value;
    const premiumSection = document.getElementById('premiumSection');
    const message = document.getElementById('loginMessage');

    if(password === "premium123") {
        premiumSection.style.display = "block";
        message.textContent = "Premium funksiyalar ochildi ✅";
        message.style.color = "green";
    } else {
        premiumSection.style.display = "none";
        message.textContent = "Parol noto‘g‘ri ❌";
        message.style.color = "red";
    }
}
