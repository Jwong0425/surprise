
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("open-button");

const envelopeScreen = document.getElementById("envelope-screen");
const slideshowScreen = document.getElementById("slideshow-screen");
const letterScreen = document.getElementById("letter-screen");

const polaroid = document.getElementById("polaroid");
const slideImage = document.getElementById("slide-image");
const slideCaption = document.getElementById("slide-caption");
const memoryText = document.getElementById("memory-text");
const counter = document.getElementById("counter");
const progressFill = document.getElementById("progress-fill");

const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");
const letterButton = document.getElementById("letter-button");

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");


// YOUR 13 MEMORIES

const memories = [
    {
        image: "images/memory-01.jpg",
        caption: "A moment with you ♡",
        note: "Goofy moments."
    },
    {
        image: "images/memory-02.jpg",
        caption: "My favorite person",
        note: "The first picture we took as a couple."
    },
    {
        image: "images/memory-03.jpg",
        caption: "Us, being us ♡",
        note: "Your first prom."
    },
    {
        image: "images/memory-04.jpg",
        caption: "A memory to keep",
        note: "First time snowboarding"
    },
    {
        image: "images/memory-05.jpg",
        caption: "Always my favorite",
        note: "Celebrating your birthday."
    },
    {
        image: "images/memory-06.jpg",
        caption: "Together ♡",
        note: "We look amazing."
    },
    {
        image: "images/memory-07.jpg",
        caption: "A night to remember",
        note: "Going to Brian's Wedding and having fun."
    },
    {
        image: "images/memory-08.jpg",
        caption: "My happy place",
        note: "First New Year party together."
    },
    {
        image: "images/memory-09.jpg",
        caption: "Enjoy every moment",
        note: "Ice Skating for the first time."
    },
    {
        image: "images/memory-10.jpg",
        caption: "You and me ♡",
        note: "So many memories made, and so many still to come."
    },
    {
        image: "images/memory-11.jpg",
        caption: "A little bit of magic",
        note: "Grateful for you."
    },
    {
        image: "images/memory-12.jpg",
        caption: "To many more",
        note: "The best part is that our story is still being written."
    },
    {
        image: "images/memory-13.jpg",
        caption: "Celebrating life with you ♡",
        note: "Here's to every birthday, milestone, and memory still ahead."
    }
];

let currentSlide = 0;


// SWITCH BETWEEN WEBSITE SCREENS

function showScreen(screenToShow) {

    [envelopeScreen, slideshowScreen, letterScreen]
        .forEach(screen => {
            screen.classList.toggle(
                "active",
                screen === screenToShow
            );
        });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// DISPLAY SELECTED PHOTO

function updateSlide(index) {

    // Prevent going outside the photo collection
    if (index < 0 || index >= memories.length) {
        return;
    }

    currentSlide = index;

    const memory = memories[currentSlide];

    // Restart Polaroid animation
    polaroid.classList.remove("animate");
    void polaroid.offsetWidth;

    // Update photo and captions
    slideImage.src = memory.image;
    slideCaption.textContent = memory.caption;
    memoryText.textContent = memory.note;

    // Update photo counter
    counter.textContent =
        `${currentSlide + 1} / ${memories.length}`;

    // Update progress bar
    progressFill.style.width =
        `${((currentSlide + 1) / memories.length) * 100}%`;

    polaroid.classList.add("animate");

    // Update navigation buttons
    prevButton.disabled = currentSlide === 0;

    // Last photo reached
    const lastPhoto = currentSlide === memories.length - 1;

    nextButton.hidden = lastPhoto;
    letterButton.hidden = !lastPhoto;
}


// NEXT PHOTO

nextButton.addEventListener("click", () => {

    if (currentSlide < memories.length - 1) {
        updateSlide(currentSlide + 1);
    }

});


// PREVIOUS PHOTO

prevButton.addEventListener("click", () => {

    if (currentSlide > 0) {
        updateSlide(currentSlide - 1);
    }

});


// CLICK THE POLAROID TO ADVANCE

polaroid.addEventListener("click", () => {

    if (currentSlide < memories.length - 1) {
        updateSlide(currentSlide + 1);
    }

});


// OPEN ENVELOPE

openButton.addEventListener("click", () => {

    openButton.disabled = true;

    envelope.classList.add("open");

    // Start background music
    music.play().then(() => {

        musicButton.textContent = "♫ Pause music";
        musicButton.setAttribute("aria-pressed", "true");

    }).catch(() => {

        musicButton.textContent = "♫ Play music";

    });

    // Wait for envelope animation
    setTimeout(() => {

        showScreen(slideshowScreen);

        // Start with first photo
        updateSlide(0);

    }, 1350);

});


// OPEN THE LOVE LETTER

letterButton.addEventListener("click", () => {

    showScreen(letterScreen);

});


// BACKGROUND MUSIC CONTROL

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicButton.textContent = "♫ Pause music";
            musicButton.setAttribute("aria-pressed", "true");

        } catch (error) {

            musicButton.textContent = "♫ Music unavailable";

            console.warn(
                "Music could not be played:",
                error
            );

        }

    } else {

        music.pause();

        musicButton.textContent = "♫ Play music";
        musicButton.setAttribute("aria-pressed", "false");

    }

});


// PRELOAD PHOTOS FOR SMOOTHER TRANSITIONS

memories.forEach(memory => {

    const image = new Image();

    image.src = memory.image;

});
