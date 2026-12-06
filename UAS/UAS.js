const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dot"));
const count = document.getElementById("count");
const namaInput = document.getElementById("nama");
const kelasInput = document.getElementById("kelas");
const sambutan = document.getElementById("sambutan");
const namaSapaan = document.getElementById("nama-sapaan");
const classBadge = document.getElementById("class-badge");
let startX = null;
let currentIndex = 0;

function updatePersonalization() {
    const name = namaInput.value.trim() || "teman hebat";
    const className = kelasInput.value.trim();

    namaSapaan.textContent = name;
    sambutan.textContent = `${name}!`;
    classBadge.textContent = className ? `Kelas ${className}` : "";
    classBadge.hidden = !className;

    document.querySelectorAll(".personal-name").forEach((element) => {
        element.textContent = name;
    });
}

function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    updatePersonalization();

    slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === currentIndex;
        slide.classList.toggle("active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === currentIndex;
        dot.classList.toggle("active", isActive);

        if (isActive) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });

    count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

document.getElementById("prev").addEventListener("click", () => {
    showSlide(currentIndex - 1);
});

document.getElementById("next").addEventListener("click", () => {
    showSlide(currentIndex + 1);
});

document.getElementById("btn-submit").addEventListener("click", () => {
    showSlide(currentIndex + 1);
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
});

document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isEditing = target instanceof HTMLElement
        && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

    if (isEditing) {
        return;
    }

    if (event.key === "ArrowRight") {
        showSlide(currentIndex + 1);
    } else if (event.key === "ArrowLeft") {
        showSlide(currentIndex - 1);
    }
});

const deck = document.getElementById("deck");
deck.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].screenX;
}, { passive: true });

deck.addEventListener("touchend", (event) => {
    if (startX === null) {
        return;
    }

    const difference = event.changedTouches[0].screenX - startX;
    startX = null;

    if (Math.abs(difference) > 50) {
        showSlide(currentIndex + (difference < 0 ? 1 : -1));
    }
}, { passive: true });

let pointerX = null;
deck.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") {
        pointerX = event.clientX;
    }
});

deck.addEventListener("pointerup", (event) => {
    if (pointerX === null) {
        return;
    }

    const difference = event.clientX - pointerX;
    pointerX = null;

    if (Math.abs(difference) > 70) {
        showSlide(currentIndex + (difference < 0 ? 1 : -1));
    }
});

function addConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const layer = document.querySelector(".confetti-layer");
    const shades = ["#ffffff", "#d7d8da", "#a9aaae", "#74767b"];

    for (let index = 0; index < 44; index += 1) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.setProperty("--x", `${Math.random() * 100}%`);
        piece.style.setProperty("--size", `${4 + Math.random() * 6}px`);
        piece.style.setProperty("--shade", shades[Math.floor(Math.random() * shades.length)]);
        piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
        piece.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
        piece.style.setProperty("--duration", `${2.4 + Math.random() * 1.8}s`);
        piece.style.setProperty("--delay", `${Math.random() * 0.7}s`);
        layer.append(piece);
    }

    window.setTimeout(() => layer.replaceChildren(), 5200);
}

showSlide(0);
addConfetti();
