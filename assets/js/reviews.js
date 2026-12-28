
/* ==============================
   REVIEWS CIRCULAR ROTATION
================================ */

const reviewCards = document.querySelectorAll(".review-card");
const reviewsStage = document.querySelector(".reviews-stage");

let reviewTimer;

function rotateReviews() {
    reviewCards.forEach(card => {
        let currentSlot = Number(card.dataset.slot);

        let nextSlot = (currentSlot + 1) % 5;

        card.dataset.slot = nextSlot;
    });
}

function startReviewAnimation() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    reviewTimer = setInterval(rotateReviews, 2000);
}

function stopReviewAnimation() {
    clearInterval(reviewTimer);
}

if (reviewsStage) {
    startReviewAnimation();

    reviewsStage.addEventListener("mouseenter", stopReviewAnimation);
    reviewsStage.addEventListener("mouseleave", startReviewAnimation);
}
