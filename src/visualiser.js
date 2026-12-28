const BASE_COLOUR = "#64748B";

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function draw(arr, highlighted = [], colour = BASE_COLOUR, sorted = new Set(), ruled_out = new Set()) {
    const container = document.getElementById("bars");
    container.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {
        const bar = document.createElement("div");
        bar.style.height = (arr[i] / Math.max(...arr)) * 300 + "px";
        bar.style.width = 40 + "px";
        let fill = BASE_COLOUR;
        if (ruled_out.has(i)) fill = "#334155";
        if (sorted.has(i)) fill = "#38BDF8";
        if (highlighted.includes(i)) fill = colour;
        bar.style.background = fill;
        container.appendChild(bar);   
    }
}

export async function animate(input, steps) {
    const arr = [...input];
    const colours = {compare: "#FACC15", swap: "#F43F5E", found: "#22C55E", }
    draw(arr);

    const sorted = new Set();
    const ruled_out = new Set();
    for (const step of steps) {
        await sleep(300);
        if (step.type === "swap") {
            [arr[step.i], arr[step.j]] = [arr[step.j], arr[step.i]];
        }
        else if (step.type === "sorted" || step.type === "ruled_out" ) {
            const set = step.type === "sorted" ? sorted : ruled_out;
            for (let i = step.from; i <= step.to; i++) set.add(i);
        }

        const positions = [step.i, step.j];
        draw(arr, positions, colours[step.type], sorted, ruled_out);
    }

    const last = steps[steps.length - 1];
    if (last && last.type !== "found") {
        draw(arr, [], BASE_COLOUR, sorted, ruled_out);
    }
}