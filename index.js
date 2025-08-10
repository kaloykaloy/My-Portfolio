document.addEventListener("DOMContentLoaded", () => {
    const paragraphs = document.querySelectorAll("#about .about-content p");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 1 }); 

    paragraphs.forEach(p => observer.observe(p));
});


const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalGallery = document.getElementById("modalGallery");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close");

// Open modal for clicked project
document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const card = this.closest(".project-card");
        const title = card.dataset.title;
        const images = card.dataset.images.split(",");
        const desc = card.dataset.desc;

        // Update modal
        modalTitle.textContent = title;
        modalGallery.innerHTML = images.map(src => `<img src="${src}" alt="">`).join("");
        modalDesc.textContent = desc;

        modal.style.display = "block";
    });
});

// Close modal
closeBtn.addEventListener("click", () => modal.style.display = "none");

// Close on outside click
window.addEventListener("click", e => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


const lightbox = document.getElementById("imageLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.querySelector(".lightbox-close");

// Open image in lightbox
modalGallery.addEventListener("click", e => {
    if (e.target.tagName === "IMG") {
        lightboxImg.src = e.target.src;
        lightbox.style.display = "flex";
    }
});

// Close lightbox
lightboxClose.addEventListener("click", () => lightbox.style.display = "none");
lightbox.addEventListener("click", e => {
    if (e.target === lightbox) lightbox.style.display = "none";
});


const popupModal = document.getElementById("popupModal");
const popupContactLink = document.getElementById("popupContactLink");
const popupCloseBtn = document.getElementById("popupCloseBtn");

// Open popup modal on click
popupContactLink.onclick = function() {
popupModal.style.display = "block";
};

// Close popup modal on close button click
popupCloseBtn.onclick = function() {
popupModal.style.display = "none";
};

// Close popup modal if clicking outside popup content
window.onclick = function(event) {
if (event.target === popupModal) {
    popupModal.style.display = "none";
}
};