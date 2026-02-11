let flickityInstance = null; // To keep track of the Flickity instance

// Function to initialize Flickity
const initializeFlickity = () => {
    if (!flickityInstance) {
        // Only initialize if it's not already initialized
        const elem = document.querySelector(".msu-hero__speakers"); // Select the parent element

        console.log(elem);

        flickityInstance = new Flickity(elem, {
            // Flickity options here
            cellSelector: ".ms-hero-speakers-col", // The individual slide class
            cellAlign: "center",
            groupCells: false,
            contain: true,
            wrapAround: true, // Enable wrap-around
            pageDots: false,
            autoPlay: 5000,
        });
        console.log("Flickity initialized");
    }
};

// Function to destroy Flickity
const destroyFlickity = () => {
    if (flickityInstance) {
        flickityInstance.destroy(); // Destroy the Flickity instance
        flickityInstance = null; // Reset the instance
        console.log("Flickity destroyed");
    }
};

// Function to check window width and fire the appropriate function
const checkWindowSize = () => {
    const minWidth = 1024; // Set the desired width threshold here (e.g., 1024)

    if (window.innerWidth <= minWidth) {
        initializeFlickity(); // Initialize Flickity if width is below or equal to the threshold
    } else {
        destroyFlickity(); // Destroy Flickity if the width is greater than the threshold
    }
};

const speakerSpeechBubble = () => {
    const speakers = document.querySelectorAll(".ms-hero-speakers-col");

    const turnOn = true;

    if (!turnOn) {
        gsap.set(".ms-hero-speakers-col", {
            cursor: "default",
        });
        return;
    }

    const tl = gsap.timeline({defaults: {duration: 1}});

    const closeAllBubbles = () => {
        const allBubbles = document.querySelectorAll(".speech-bubble");
        const allSpeakersImg = document.querySelectorAll(".ms-hero-speakers-col img");

        gsap.to(allBubbles, {
            opacity: 0,
            y: 100,
            pointerEvents: "none",
        });

        gsap.to(
            allSpeakersImg,
            {
                duration: 0.5,
                filter: "grayscale(100%)",
                ease: "power4.inOut",
            },
            "<"
        );
    };

    speakers.forEach((speaker) => {
        const speakerImg = speaker.querySelector("img");
        const speachBubble = speaker.querySelector(".speech-bubble");
        let closeBubble = speaker.querySelector(".close-bubble");

        if (speakerImg) {
            speakerImg.addEventListener("click", (e) => {
                e.preventDefault();
                closeAllBubbles();

                tl.to(speakerImg, {
                    duration: 0.5,
                    filter: "grayscale(0)",
                    ease: "power4.inOut",
                }).to(
                    speachBubble,
                    {
                        opacity: 1,
                        y: 40,
                        pointerEvents: "all",
                        ease: "power4.inOut",
                    },
                    "<"
                );
            });
        }

        // Check if closeBubble exists before adding event listener
        if (closeBubble) {
            closeBubble.addEventListener("click", (e) => {
                e.preventDefault();
                tl.to(speachBubble, {
                    opacity: 0,
                    y: 100,
                    ease: "power4.inOut",
                }).to(
                    speakerImg,
                    {
                        duration: 0.5,
                        filter: "grayscale(100%)",
                        ease: "power4.inOut",
                    },
                    "<"
                );
            });
        }
    });
};

const moneyHands = () => {
    const moneyHands = document.querySelector(".money-hands");
    const dollarSign = moneyHands.querySelector(".dollar-sign");

    const tl = gsap.timeline({defaults: {duration: 1}});

    tl.from(moneyHands, {
        scrollTrigger: {
            trigger: moneyHands,
            start: "top 90%",
            end: "bottom 60%",
            toggleActions: "play none none none",
            scrub: true,
        },
        x: "100%",
        ease: "power4.inOut",
    });
};

// Parallax effect
const parallax = (element, distance, speed) => {
    const item = document.querySelector(element);

    if (window.innerWidth < 1024) {
        return;
    }

    gsap.to(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 120%",
            end: "bottom -80%",
            scrub: true,
        },
        y: distance * 2 * speed * -1,
    });
};

const animateListItems = () => {
    const tl = gsap.timeline({
        defaults: {duration: 0.5, opacity: 0, y: 50, stagger: 0.2},
    });

    const listItems = document.querySelectorAll(".msu-benefits li");

    tl.from(listItems, {
        scrollTrigger: {
            trigger: ".msu-benefits", // Or use listItems if you have it defined
            start: "top bottom", // Animation starts when the top of the element enters the bottom of the viewport
            end: "bottom top", // Animation ends when the bottom of the element leaves the top of the viewport
            scrub: false,
            onEnter: () => {
                tl.play(); // Play when entering from the top
            },
            onLeave: () => {
                tl.reverse(); // Reverse when leaving downwards
            },
            onEnterBack: () => {
                tl.play(); // Play again when re-entering from the bottom
            },
            onLeaveBack: () => {
                tl.reverse(); // Reverse when leaving upwards
            },
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
    });
};

const loadInSpeakers = () => {
    const speakers = document.querySelectorAll(".featured-speakers .speaker");

    const tl = gsap.timeline({
        defaults: {duration: 0.5, opacity: 0, y: 50, stagger: 0.2},
    });

    tl.from(speakers, {
        scrollTrigger: {
            trigger: ".featured-speakers", // Or use listItems if you have it defined
            start: "top bottom", // Animation starts when the top of the element enters the bottom of the viewport
            end: "bottom top", // Animation ends when the bottom of the element leaves the top of the viewport
            scrub: false,
            onEnter: () => {
                tl.play(); // Play when entering from the top
            },
            onLeave: () => {
                tl.reverse(); // Reverse when leaving downwards
            },
            onEnterBack: () => {
                tl.play(); // Play again when re-entering from the bottom
            },
            onLeaveBack: () => {
                tl.reverse(); // Reverse when leaving upwards
            },
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
    });
};

const animateCardsOnScroll = () => {
    const cardOne = document.querySelector(".msu-cta-cards .card--one");
    const cardTwo = document.querySelector(".msu-cta-cards .card--two");
    const cardThree = document.querySelector(".msu-cta-cards .card--three");

    const tl = gsap.timeline();
    let duration = 1;

    tl.from(cardOne, {
        scrollTrigger: {
            trigger: ".msu-cta-cards",
            start: "top bottom",
            end: "bottom top",
            scrub: false,
            onEnter: () => {
                tl.play();
            },
            onLeave: () => {
                tl.reverse();
            },
            onEnterBack: () => {
                tl.play();
            },
            onLeaveBack: () => {
                tl.reverse();
            },
        },
        x: "-100%",
        opacity: 0,
        duration: duration,
        ease: "power3.inOut",
    })
        .from(
            cardTwo,
            {
                y: 100,
                opacity: 0,
                duration: duration,
                ease: "power3.inOut",
            },
            "<"
        )
        .from(
            cardThree,
            {
                x: "100%",
                opacity: 0,
                duration: duration,
                ease: "power3.inOut",
            },
            "<"
        );
};

// Function to run when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    // Initialize GSAP's ScrollTrigger (required for ScrollSmoother)
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Initialize ScrollSmoother
    const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper", // The container element that holds your entire page content
        content: "#smooth-content", // The content inside the wrapper that will be smoothed
        smooth: 1.8, // The smoothness level (1 is normal, 3 is very smooth)
        effects: true, // Enable effects like parallax scrolling
    });

    // Fire the checkWindowSize function when the DOM is ready
    checkWindowSize();
    parallax(".parallax-image-ribbon img", 500, 0.1);
    speakerSpeechBubble();
    moneyHands();

    if (window.innerWidth > 1024) {
        animateCardsOnScroll();
        loadInSpeakers();
        animateListItems();
    }

    ScrollTrigger.refresh();

    // Add event listener for window resize and check window size again
    window.addEventListener("resize", checkWindowSize);
});
