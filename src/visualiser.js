function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function draw(arr) {
    const container = document.getElementById("bars");
    container.innerHTML = "";

    for (const value of arr) {
        const bar = document.createElement("div");
        bar.style.height = value * 40 + "px";
        bar.style.width = 40 + "px";
        bar.style.background = "azure";
        container.appendChild(bar);
    }
}

export async function animate(input, steps) {
    const arr = [...input];
    draw(arr);

    for (const step of steps) {
        await sleep(500);
        if (step.type == "swap") {
            [arr[step.i], arr[step.j]] = [arr[step.j], arr[step.i]];
            draw(arr);
        }
    }
}