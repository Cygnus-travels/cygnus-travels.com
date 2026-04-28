<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Cygnus Adventures</title>
<link rel="stylesheet" href="style.css">
</head>

<body>

<!-- NAVBAR -->
<nav class="navbar">
    <h2 class="logo">Cygnus Adventures</h2>
    <ul>
        <li><a href="#">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="#places">Places</a></li>
        <li><a href="#booking">Contact</a></li>
        <li><a href="#reviews">Reviews</a></li>
    </ul>
</nav>

<!-- HEADER -->
<header>
    <h1>Explore Northern Pakistan</h1>
    <p>Travel with Cygnus Adventures</p>
    <a href="#booking" class="btn">Book Now</a>
</header>

<!-- SLIDER -->
<section class="slider">
    <img id="slide" src="pics/gilgit.png">
</section>

<!-- PLACES -->
<section id="places">

<div class="place">
    <h2>Gilgit</h2>
    <img src="pics/gilgit.png">
    <button onclick="bookNow('Gilgit')">Book</button>
</div>

<div class="place">
    <h2>Hunza</h2>
    <img src="pics/hunza.png">
    <button onclick="bookNow('Hunza')">Book</button>
</div>

<div class="place">
    <h2>Astore</h2>
    <img src="pics/astore.png">
    <button onclick="bookNow('Astore')">Book</button>
</div>

<div class="place">
    <h2>Ghizer</h2>
    <img src="pics/ghizer.png">
    <button onclick="bookNow('Ghizer')">Book</button>
</div>

<div class="place">
    <h2>Naltar</h2>
    <img src="pics/naltar.png">
    <button onclick="bookNow('Naltar')">Book</button>
</div>

</section>

<!-- BOOKING -->
<section id="booking" class="booking">
    <h2>Book Your Trip</h2>
    <form onsubmit="return submitForm()">
        <input type="text" placeholder="Name" required>
        <input type="email" placeholder="Email" required>
        <input type="text" id="destination" placeholder="Destination" required>
        <button type="submit">Submit</button>
    </form>
</section>

<!-- REVIEWS -->
<section id="reviews" class="reviews">
    <h2>Customer Reviews</h2>

    <input type="text" id="reviewName" placeholder="Your Name">
    <textarea id="reviewText" placeholder="Write review"></textarea>
    <button onclick="addReview()">Submit</button>

    <div id="reviewList"></div>
</section>

<!-- FOOTER -->
<footer>
    <p>📞 03555554055</p>
</footer>

<script src="script.js"></script>

</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>About</title>
<link rel="stylesheet" href="style.css">
</head>

<body>

<nav class="navbar">
    <h2>Cygnus Adventures</h2>
    <ul>
        <li><a href="index.html">Home</a></li>
    </ul>
</nav>

<header>
    <h1>About Us</h1>
</header>

<section class="about">
    <p>
        We provide travel tours across Northern Pakistan including Hunza, Gilgit, Astore, and more.
    </p>
</section>

</body>
</html>
body {
    margin: 0;
    font-family: Arial;
}

/* NAVBAR */
.navbar {
    display: flex;
    justify-content: space-between;
    background: #023e8a;
    color: white;
    padding: 15px;
}

.navbar ul {
    display: flex;
    list-style: none;
    gap: 15px;
}

.navbar a {
    color: white;
    text-decoration: none;
}

/* HEADER */
header {
    text-align: center;
    background: #0077b6;
    color: white;
    padding: 30px;
}

/* BUTTON */
.btn, button {
    background: #00b4d8;
    padding: 10px;
    border: none;
    color: white;
    cursor: pointer;
}

/* SLIDER */
.slider img {
    width: 90%;
    max-width: 600px;
    display: block;
    margin: auto;
}

/* PLACES */
#places {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px,1fr));
}

.place {
    margin: 20px;
    padding: 15px;
    background: #eee;
    text-align: center;
}

.place img {
    width: 100%;
    height: 200px;
}

/* BOOKING */
.booking input {
    display: block;
    margin: 10px auto;
    padding: 10px;
}

/* REVIEWS */
.review-box {
    background: #fff;
    border: 1px solid #ccc;
    margin: 10px;
    padding: 10px;
}
let images = [
    "pics/gilgit.png",
    "pics/hunza.png",
    "pics/astore.png",
    "pics/naltar.png",
    "pics/ghizer.png"
];

let i = 0;

setInterval(() => {
    let slide = document.getElementById("slide");
    if (slide) {
        i = (i + 1) % images.length;
        slide.src = images[i];
    }
}, 3000);

function bookNow(place) {
    document.getElementById("destination").value = place;
    location.href = "#booking";
}

function submitForm() {
    alert("Booking submitted!");
    return true;
}

function addReview() {
    let name = document.getElementById("reviewName").value;
    let text = document.getElementById("reviewText").value;

    if (!name || !text) return alert("Fill all fields");

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.push({ name, text });

    localStorage.setItem("reviews", JSON.stringify(reviews));

    loadReviews();

    document.getElementById("reviewName").value = "";
    document.getElementById("reviewText").value = "";
}

function loadReviews() {
    let list = document.getElementById("reviewList");
    if (!list) return;

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    list.innerHTML = "";

    reviews.forEach(r => {
        list.innerHTML += `<div class="review-box">
        <strong>${r.name}</strong>
        <p>${r.text}</p>
        </div>`;
    });
}

window.onload = loadReviews;
