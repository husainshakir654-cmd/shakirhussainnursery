// 🌿 Shakir Hussain Nursery Website JavaScript 🌿

// Welcome Button Message
function showMessage() {
    alert("🌱 Welcome to Shakir Hussain Nursery!");
}

// Buy Button Function
function buyNow(plantName) {
    alert("✅ آپ نے منتخب کیا: " + plantName + "\n💰 قیمت جلد شامل کی جائے گی");
}

// WhatsApp Order Function
function orderOnWhatsApp(plantName) {

    let phoneNumber = "923001234567"; // اپنا WhatsApp نمبر یہاں لکھیں

    let message = "السلام علیکم، مجھے یہ پلانٹ چاہیے: " + plantName;

    let whatsappURL =
        "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

// Dark Mode Function
function darkMode() {

    document.body.classList.toggle("dark");

}

// Search Plant Function
function searchPlant() {

    let input =
        document.getElementById("search").value.toLowerCase();

    let cards =
        document.getElementsByClassName("card");

    for (let i = 0; i < cards.length; i++) {

        let plantName =
            cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (plantName.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// Page Load Welcome
window.onload = function () {

    console.log("🌿 Shakir Hussain Nursery Website Loaded Successfully");

};