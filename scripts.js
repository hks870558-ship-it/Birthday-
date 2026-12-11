// SELECT ELEMENTS

const petalLayer = document.getElementById("petalLayer");

const navLinks = document.getElementById("navLinks");

const menuToggle = document.getElementById("menuToggle");

const giftBox = document.getElementById("giftBox");

const giftButton = document.getElementById("giftButton");

const giftMessage = document.getElementById("giftMessage");

const modal = document.getElementById("letterModal");


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// FALLING PETALS

function makePetal() {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent =
        Math.random() > 0.5 ? "✿" : "❀";

    petal.style.left =
        Math.random() * 100 + "vw";

    petal.style.fontSize =
        (10 + Math.random() * 13) + "px";

    petal.style.animationDuration =
        (7 + Math.random() * 7) + "s";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
    );

    petalLayer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 15000);
}

setInterval(makePetal, 650);


// MOBILE MENU

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});


// CLOSE MENU AFTER CLICKING LINK

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


// SPARKLE BUTTON

document.getElementById("sparkleButton")
    .addEventListener("click", event => {

        const rect =
            event.currentTarget.getBoundingClientRect();

        for (let i = 0; i < 14; i++) {

            const star = document.createElement("span");

            star.className = "spark";

            star.textContent =
                i % 2 ? "✧" : "✦";

            star.style.left =
                (rect.left + rect.width / 2 +
                Math.random() * 110 - 55) + "px";

            star.style.top =
                (rect.top + rect.height / 2 +
                Math.random() * 55 - 25) + "px";

            star.style.fontSize =
                (12 + Math.random() * 12) + "px";

            document.body.appendChild(star);

            setTimeout(() => {
                star.remove();
            }, 950);

        }

    });


// OPEN GIFT

function openGift() {

    if (giftBox.classList.contains("open")) {
        return;
    }

    giftBox.classList.add("open");

    giftMessage.classList.add("show");

    giftButton.textContent =
        "Your wish is on its way 💗";

    giftButton.disabled = true;

    burstConfetti();

}


// GIFT BUTTON CLICK

giftButton.addEventListener("click", openGift);


// GIFT BOX CLICK

giftBox.addEventListener("click", openGift);


// GIFT BOX KEYBOARD ACCESS

giftBox.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openGift();

    }

});


// CONFETTI EFFECT

function burstConfetti() {

    const symbols = ["✦", "✧", "♡", "❀", "✿"];

    for (let i = 0; i < 42; i++) {

        const bit = document.createElement("span");

        bit.className = "spark";

        bit.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        bit.style.left =
            (window.innerWidth * (0.2 + Math.random() * 0.6))
            + "px";

        bit.style.top =
            (window.innerHeight * (0.35 + Math.random() * 0.25))
            + "px";

        bit.style.fontSize =
            (13 + Math.random() * 18) + "px";

        document.body.appendChild(bit);

        setTimeout(() => {
            bit.remove();
        }, 1000);

    }

}


// OPEN LETTER POPUP

document.getElementById("letterButton")
    .addEventListener("click", () => {

        modal.classList.add("show");

        modal.setAttribute("aria-hidden", "false");

    });


// CLOSE LETTER POPUP

function closeModal() {

    modal.classList.remove("show");

    modal.setAttribute("aria-hidden", "true");

}

document.getElementById("modalClose")
    .addEventListener("click", closeModal);


// CLOSE POPUP WHEN CLICKING OUTSIDE

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeModal();

    }

});


// CLOSE POPUP WITH ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});