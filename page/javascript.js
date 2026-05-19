function toggletext(buttonEl) {
    const targetId = buttonEl.getAttribute("data-target");
    const el = document.getElementById(targetId);
    if (!el) return;
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function hidetext() {
    const buttons = document.getElementsByClassName("closebtn");

    for (const btn of buttons) {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const text = document.getElementById(targetId);
            if (text) text.style.display = "none";
        });
    }
}

function startsite() {
    document.getElementById("loadingscreen").style.display = "none";
    document.getElementById("mainSite").style.display = "block";
}