document.addEventListener("DOMContentLoaded", function() {
    const songImages = document.querySelectorAll(".song-item img");

    songImages.forEach(image => {
        image.addEventListener("click", function() {
            window.location.href = "Detailsong_page.html";
        });
    });
});
