const fills = document.querySelectorAll(".fill");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width =
                entry.target.style.getPropertyValue("--w");
        }
    });
}, { threshold: 0.5 });

fills.forEach(fill => observer.observe(fill));

const modal = document.getElementById("videoModal");
const video = document.getElementById("projectVideo");
const openBtns = document.querySelectorAll(".openVideo");
const closeBtn = document.getElementById("closeVideo");

openBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const videoSrc = btn.getAttribute("data-video");
        video.src = videoSrc;
        modal.style.display = "flex";
        video.play();
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        video.pause();
        video.currentTime = 0;
    }
});
