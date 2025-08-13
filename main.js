let currentSlide = 1;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(n) {
	const dots = document.querySelectorAll(".slide-dot");

	if (n > totalSlides) currentSlide = 1;
	if (n < 1) currentSlide = totalSlides;

	slides.forEach((slide) => slide.classList.remove("active"));
	dots.forEach((dot) => dot.classList.remove("bg-green-500"));
	dots.forEach((dot) => dot.classList.add("bg-gray-300"));

	document.getElementById(`slide${currentSlide}`).classList.add("active");
	dots[currentSlide - 1].classList.remove("bg-gray-300");
	dots[currentSlide - 1].classList.add("bg-green-500");

	// Update counter and progress
	document.getElementById("slideCounter").textContent =
		`${currentSlide} / ${totalSlides}`;
	document.getElementById("progressBar").style.width = `${
		(currentSlide / totalSlides) * 100
	}%`;

	// Update navigation buttons
	document.getElementById("prevBtn").style.opacity =
		currentSlide === 1 ? "0.5" : "1";
	document.getElementById("nextBtn").style.opacity =
		currentSlide === totalSlides ? "0.5" : "1";
}

function nextSlide() {
	if (currentSlide < totalSlides) {
		currentSlide++;
		showSlide(currentSlide);
	}
}

function previousSlide() {
	if (currentSlide > 1) {
		currentSlide--;
		showSlide(currentSlide);
	}
}

function changeSlide(direction) {}

function goToSlide(n) {
	currentSlide = n;
	showSlide(currentSlide);
}

// Keyboard navigation
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowRight" || e.key === " ") {
		e.preventDefault();
		nextSlide();
	} else if (e.key === "ArrowLeft") {
		e.preventDefault();
		previousSlide();
	}
});

// Initialize
showSlide(currentSlide);
