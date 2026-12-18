document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-nav");

menuButton.addEventListener("click", function () {
    const menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!menuIsOpen));
    menuButton.setAttribute("aria-label", menuIsOpen ? "Open navigation" : "Close navigation");
    mainNavigation.classList.toggle("is-open");
});

const navigationLinks = mainNavigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        mainNavigation.classList.remove("is-open");
    });
});

const revealItems = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
} else {
  
    revealItems.forEach(function (item) {
        item.classList.add("is-visible");
    });
}
