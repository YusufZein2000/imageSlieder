let slides = document.getElementById("slides")
let index = 0
console.log(slides)
function showSlides() {
    index = (index + 4) % 4
    slides.style.transform = `translateX(-${index*800}px)`
}
document.addEventListener("keydown",(event) =>{
    if (event.key === "ArrowRight") {
        index++
        showSlides()
    }
    if (event.key === "ArrowLeft") {
        index--
        showSlides()
    }
})

