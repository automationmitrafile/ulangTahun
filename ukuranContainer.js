const container = document.querySelector(".container");

function resizeContainer() {

    const ratio = 2 / 1;

    if (window.innerWidth < 500) {

    const ratio = 2;

    // Pakai 85% tinggi layar
    const maxWidth = window.innerHeight * 0.98;
    const maxHeight = window.innerWidth * 0.98;

    let width = maxWidth;
    let height = width / ratio;

    if (height > maxHeight) {
        height = maxHeight;
        width = height * ratio;
    }

    container.style.width = width + "px";
    container.style.height = height + "px";

    container.style.position = "fixed";
    container.style.left = "50%";
    container.style.top = "50%";
    container.style.transform =
     "translate(-50%, -50%) rotate(90deg)";
    }    else {

        // Desktop
        container.style.position = "";
        container.style.left = "";
        container.style.top = "";
        container.style.transform = "";
        container.style.height = "";

        if (window.innerWidth >= 4096) {

            container.style.width = "3800px";

        } else {

            const scale = window.innerWidth / 4096;
            container.style.width = (3846 * scale) + "px";

        }

        container.style.aspectRatio = "2 / 1";
    }
    
    const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
            const w = entry.contentRect.width;
            const h = entry.contentRect.height;

            entry.target.style.setProperty("--w", `${w}px`);
            entry.target.style.setProperty("--h", `${h}px`);
            entry.target.style.setProperty("--s", `${Math.min(w, h)}px`);
        }
    });

    document.querySelectorAll(
        ".headerLeft, .headerCenter, .headerRight, .profil, .menu, .mode, .pilihanFloor, .boxValue, .pilihanWaktu, .boxChart, .boxChartEnergy"
    ).forEach(el => {
        resizeObserver.observe(el);
    });
    
}
resizeContainer();
window.addEventListener("resize", resizeContainer);