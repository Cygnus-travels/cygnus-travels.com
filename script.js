// IMAGE SLIDER
let images = [
    "pics/gilgit city.png",
    "pics/hunza.png",
    "pics/astore.png",
    "pics/naltar.png",
    "pics/Screenshot 2026-04-27 233355.png"
];

let index = 0;

function changeImage() {
    let slide = document.getElementById("slide");
    if (slide) {
        index = (index + 1) % images.length;
        slide.src = images[index];
    }
}

setInterval(changeImage, 3000);


// BOOK NOW
function bookNow(place) {
    let destination = document.getElementById("destination");
    if (destination) {
        destination.value = place;
        window.location.href = "#booking";
    }
}


// FORM SUBMIT
function submitForm() {
    alert("✅ Booking submitted! We will contact you soon.");
    return true;
}


// ADD REVIEW
function addReview() {
    let name = document.getElementById("reviewName").value;
    let text = document.getElementById("reviewText").value;

    if (name === "" || text === "") {
        alert("Please fill all fields");
        return;
    }

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push({ name, text });
    localStorage.setItem("reviews", JSON.stringify(reviews));

    document.getElementById("reviewName").value = "";
    document.getElementById("reviewText").value = "";

    loadReviews();
}


// LOAD REVIEWS
function loadReviews() {
    let list = document.getElementById("reviewList");
    if (!list) return;

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    list.innerHTML = "";

    reviews.forEach(r => {
        let div = document.createElement("div");
        div.className = "review-box";
        div.innerHTML = "<strong>" + r.name + "</strong><p>" + r.text + "</p>";
        list.appendChild(div);
    });
}


// AUTO LOAD REVIEWS
document.addEventListener("DOMContentLoaded", function () {
    loadReviews();
});