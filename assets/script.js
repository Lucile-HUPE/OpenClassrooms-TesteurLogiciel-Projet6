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

let dots = document.querySelector(".dots");

const slideImgPath = "./assets/images/slideshow/";
let leftArrow = document.querySelector("#banner .arrow_left");
let rightArrow = document.querySelector("#banner .arrow_right");
let bannerImg = document.querySelector(".banner-img");
let slideIndex = 0;

for (index = 0; index < slides.length; index++) {
	let dotId = "slideDot" + (index + 1);
	let dot = `
		<input class="dot" type="radio" id="${dotId}" name="slideDot">
	`;
	dots.innerHTML += dot;
}

updateSlideShowImg();

function updateSlideShowImg() {
	bannerImg.src = slideImgPath + slides[slideIndex].image;
	bannerImg.alt = slides[slideIndex].tagLine;

	for (index = 0; index < slides.length; index++) {
		let dotId = "slideDot" + (index + 1);
		let dot = document.getElementById(dotId)
		const isSelected = index == slideIndex;
		dot.checked = isSelected;
		if (isSelected)
		{
			dot.classList.add("dot_selected");
		}
		else
		{
			dot.classList.remove("dot_selected");
		}
	}
}

leftArrow.addEventListener("click", () => {
	slideIndex--;
	if (slideIndex < 0)
		slideIndex = slides.length - 1;

	updateSlideShowImg();
})

rightArrow.addEventListener("click", () => {
	slideIndex++;
	if (slideIndex >= slides.length)
		slideIndex = 0;

	updateSlideShowImg();
})