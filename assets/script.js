const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const slideImgPath = "./assets/images/slideshow/";
let bannerImg = document.querySelector(".banner-img");
let slideIndex = 0;

function updateSlideShowImg(index) {
	slideIndex = index;
	bannerImg.src = slideImgPath + slides[index].image;
	bannerImg.alt = slides[index].tagLine;

	for (i = 0; i < slides.length; i++) {
		const dotId = "slideDot" + (i + 1);
		let dot = document.getElementById(dotId)
		const isSelected = (i == slideIndex);
		dot.checked = isSelected;
		if (isSelected) {
			dot.classList.add("dot_selected");
		}
		else {
			dot.classList.remove("dot_selected");
		}
	}
}

function main() {
	let dots = document.querySelector(".dots");
	for (i = 0; i < slides.length; i++) {
		let dotId = "slideDot" + (i + 1);
		let dot = `
		<input class="dot" type="radio" id="${dotId}" name="slideDot">
	`;
		dots.innerHTML += dot;
	}

	updateSlideShowImg(0);

	const dotsAll = document.querySelectorAll(".dot");
	dotsAll.forEach((dot, index) => {
		dot.addEventListener("change", () => {
			if (event.target.checked)
				updateSlideShowImg(index);
		});
	});

	const leftArrow = document.querySelector("#banner .arrow_left");
	const rightArrow = document.querySelector("#banner .arrow_right");

	leftArrow.addEventListener("click", () => {
		slideIndex--;
		if (slideIndex < 0)
			slideIndex = slides.length - 1;
		updateSlideShowImg(slideIndex);
	})

	rightArrow.addEventListener("click", () => {
		slideIndex++;
		if (slideIndex >= slides.length)
			slideIndex = 0;
		updateSlideShowImg(slideIndex);
	})
}

main();