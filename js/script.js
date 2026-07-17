// ================================
// ROYAL STAY - SCRIPT.JS
// ================================

// Hero Search

const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        const branch = document.getElementById("branchSearch").value;
        const room = document.getElementById("roomSearch").value;

        localStorage.setItem("selectedBranch", branch);
        localStorage.setItem("selectedRoom", room);

        window.location.href = "pages/booking.html";

    });

}

// Auto Fill Booking

const bookingBranch = document.getElementById("bookingBranch");
const bookingRoom = document.getElementById("bookingRoom");

if (bookingBranch) {

    bookingBranch.value =
        localStorage.getItem("selectedBranch") || "";

}

if (bookingRoom) {

    bookingRoom.value =
        localStorage.getItem("selectedRoom") || "";

}

// ================================
// BOOKING SUMMARY
// ================================

const adults = document.getElementById("adults");
const children = document.getElementById("children");
const food = document.getElementById("food");
const parking = document.getElementById("parking");

const summaryBranch = document.getElementById("summaryBranch");
const summaryRoom = document.getElementById("summaryRoom");
const summaryAdults = document.getElementById("summaryAdults");
const summaryChildren = document.getElementById("summaryChildren");
const summaryFood = document.getElementById("summaryFood");
const summaryParking = document.getElementById("summaryParking");

function updateBookingSummary() {

    if (summaryBranch && bookingBranch)
        summaryBranch.textContent = bookingBranch.value || "Not Selected";

    if (summaryRoom && bookingRoom)
        summaryRoom.textContent = bookingRoom.value || "Not Selected";

    if (summaryAdults && adults)
        summaryAdults.textContent = adults.value;

    if (summaryChildren && children)
        summaryChildren.textContent = children.value;

    if (summaryFood && food)
        summaryFood.textContent = food.value;

    if (summaryParking && parking)
        summaryParking.textContent = parking.value;
}

// Events

if (bookingBranch) bookingBranch.addEventListener("change", updateBookingSummary);
if (bookingRoom) bookingRoom.addEventListener("change", updateBookingSummary);
if (adults) adults.addEventListener("input", updateBookingSummary);
if (children) children.addEventListener("input", updateBookingSummary);
if (food) food.addEventListener("change", updateBookingSummary);
if (parking) parking.addEventListener("change", updateBookingSummary);

// Load Initial Summary

updateBookingSummary();

// ================================
// CONFIRM BOOKING
// ================================

const confirmBooking = document.getElementById("confirmBooking");

if (confirmBooking) {

    confirmBooking.addEventListener("click", function () {

        const fullName = document.getElementById("fullName");
        const mobile = document.getElementById("mobile");
        const email = document.getElementById("email");
        const checkIn = document.getElementById("checkIn");
        const checkOut = document.getElementById("checkOut");

        if (
            !fullName.value.trim() ||
            !mobile.value.trim() ||
            !email.value.trim() ||
            !bookingBranch.value ||
            !bookingRoom.value ||
            !checkIn.value ||
            !checkOut.value
        ) {
            alert("⚠️ Please fill all required fields.");
            return;
        }

        updateBookingSummary();

        alert(
            "🎉 Booking Confirmed Successfully!\n\n" +
            "Thank you for choosing Royal Stay Hotels."
        );
    });

}

// ================================
// PAYMENT BUTTON
// ================================

const paymentBtn = document.getElementById("paymentBtn");

if (paymentBtn) {

    paymentBtn.addEventListener("click", function () {

        alert("💳 Payment Gateway Coming Soon!\n\nThis feature will be integrated in the next version.");

    });

}


// ================================
// CONTACT FORM
// ================================

const sendMessage = document.getElementById("sendMessage");

if (sendMessage) {

    sendMessage.addEventListener("click", function () {

        const name = document.getElementById("contactName");
        const email = document.getElementById("contactEmail");
        const mobile = document.getElementById("contactMobile");
        const message = document.getElementById("contactMessage");

        const subject = document.getElementById("contactSubject");

      if (
    !name.value.trim() ||
    !email.value.trim() ||
    !mobile.value.trim() ||
    !subject.value.trim() ||
    !message.value.trim()
) {

            alert("⚠️ Please fill all required fields.");
            return;

        }

        alert("✅ Message Sent Successfully!\n\nOur team will contact you soon.");

        document.querySelector(".contactForm").reset();

    });

}

/*================ CART =================*/

const cartBtn = document.getElementById("cartBtn");
const cartBox = document.getElementById("cartBox");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");

let total = 0;
let count = 0;

if(cartBtn){

cartBtn.onclick = function(e){

e.preventDefault();

cartBox.classList.add("active");

}

}

if(closeCart){

closeCart.onclick = function(){

cartBox.classList.remove("active");

}

}

const buttons = document.querySelectorAll(".menuCard .bookBtn");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        if(cartItems.innerHTML.includes("Your cart is empty")){
            cartItems.innerHTML = "";
        }

        const card = this.closest(".menuCard");

        const name = card.querySelector("h3").innerText;

        const priceText = card.querySelector("h2").innerText;

        const price = parseInt(priceText.replace("₹",""));

        const item = document.createElement("div");

        item.className = "cartItem";

        item.innerHTML = `
            <span>${name}</span>
            <span>₹${price}</span>
        `;

        cartItems.appendChild(item);

        count++;
        total += price;

        cartCount.innerText = count;
        totalPrice.innerText = total;

    });

});