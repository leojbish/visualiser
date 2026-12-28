function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function bubble_sort(input) {
    const arr = [...input];
    const steps = [];
    let swapped = true;
    let pass = 0;

    while (swapped == true) {
        swapped = false;
        for (let j = 0; j < arr.length - 1 - pass; j++) {
            steps.push({type: "compare", i: j, j: j+1});
            if (arr[j] > arr[j+1]) {
                steps.push({type: "swap", i: j, j: j+1});
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                swapped = true;
            }
        }
        pass += 1;
    }

    return steps;
}

function draw(arr) {
    const container = document.getElementById("bars");
    container.innerHTML = "";

    for (const value of arr) {
        const bar = document.createElement("div");
        bar.style.height = value * 40 + "px";
        bar.style.width = 40 + "px";
        bar.style.background = "black";
        container.appendChild(bar);
    }
}

async function animate(input, steps) {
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

const data = [5,4,2,1];
animate(data, bubble_sort(data));