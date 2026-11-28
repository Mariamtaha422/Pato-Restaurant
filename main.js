
/* Pato Restaurant - Main JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    /* Gallery images */
    const images = Array.from(document.querySelectorAll(".gallery-image"));

    /* Image viewer elements */
    const imageViewer = document.getElementById("imageViewer");
    const largeImage = document.getElementById("largeImage");
    const closeViewer = document.getElementById("closeViewer");
    const prevImage = document.getElementById("prevImage");
    const nextImage = document.getElementById("nextImage");

    /* Current image index */
    let currentIndex = 0;

    /* Do not run gallery code if its HTML elements are missing */
    if (!images.length || !imageViewer || !largeImage ||
        !closeViewer || !prevImage || !nextImage) {
        return;
    }

    /* Show selected image */
    function showImage(index) {

        currentIndex = (index + images.length) % images.length;

        largeImage.src = images[currentIndex].src;

        largeImage.alt = images[currentIndex].alt || "Gallery Image";
    }

    /* Open image */
    images.forEach(function (image, index) {

        image.addEventListener("click", function () {

            showImage(index);

            imageViewer.style.display = "flex";

            imageViewer.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

        });

    });

    /* Close image viewer */
    function hideViewer() {

        imageViewer.style.display = "none";

        imageViewer.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    closeViewer.addEventListener("click", hideViewer);

    /* Close when clicking outside the image */
    imageViewer.addEventListener("click", function (event) {

        if (event.target === imageViewer) {

            hideViewer();

        }

    });

    /* Next image */
    nextImage.addEventListener("click", function (event) {

        event.stopPropagation();

        showImage(currentIndex + 1);

    });

    /* Previous image */
    prevImage.addEventListener("click", function (event) {

        event.stopPropagation();

        showImage(currentIndex - 1);

    });

    /* Prevent clicks on the large image from closing the viewer */
    largeImage.addEventListener("click", function (event) {

        event.stopPropagation();

    });

    /* Keyboard controls */
    document.addEventListener("keydown", function (event) {

        if (imageViewer.style.display !== "flex") {

            return;

        }

        if (event.key === "Escape") {

            hideViewer();

        } else if (event.key === "ArrowRight") {

            showImage(currentIndex + 1);

        } else if (event.key === "ArrowLeft") {

            showImage(currentIndex - 1);

        }

    });

});
