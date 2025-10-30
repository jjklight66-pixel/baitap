document.addEventListener("DOMContentLoaded", () => {
    const images = ["img/1.png", "img/2.png", "img/3.png", "img/4.png"];
    let index = 0;
    const imgElement = document.getElementById("slider-img");

    function showImage(newIndex) {
        imgElement.style.transition = "opacity 0.3s ease-in-out";
        imgElement.style.opacity = 0;

        setTimeout(() => {
            imgElement.src = images[newIndex];
            imgElement.style.opacity = 1;
        }, 150);
    }

    function next() {
        index = (index + 1) % images.length;
        showImage(index);
    }

    function prev() {
        index = (index - 1 + images.length) % images.length;
        showImage(index);
    }

    // Click nút điều hướng
    document.getElementById("next-right").addEventListener("click", next);
    document.getElementById("next-left").addEventListener("click", prev);

    // Vuốt trên PC
    let startX = 0;
    imgElement.addEventListener("mousedown", (e) => (startX = e.clientX));
    imgElement.addEventListener("mouseup", (e) => {
        if (e.clientX < startX - 50) next();
        if (e.clientX > startX + 50) prev();
    });

    // Vuốt trên mobile
    imgElement.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
    imgElement.addEventListener("touchend", (e) => {
        const endX = e.changedTouches[0].clientX;
        if (endX < startX - 50) next();
        if (endX > startX + 50) prev();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const h1 = document.getElementById("color-text");
    const text = h1.textContent;

    const firstPart = text.slice(0, -11);
    const lastPart = text.slice(-11);

    h1.innerHTML = `${firstPart}<span style="color: blue">${lastPart}</span>`;
});

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("menu-toggle");
    const categoryMenu = document.getElementById("category-menu");

    toggleBtn.addEventListener("click", () => {
        categoryMenu.classList.toggle("active");
    });
});

// Toggle hiển thị menu trên mobile
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const bottomHeader = document.getElementById("category-menu");

    menuToggle.addEventListener("click", () => {
        bottomHeader.classList.toggle("show");
    });
});
