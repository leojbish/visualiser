export function bubble_sort(input) {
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
        steps.push({type: "sorted", from: arr.length - 1 - pass, to: arr.length});
        pass += 1;
    }
    
    steps.push({type: "sorted", from: 0, to: arr.length - 1});
    return steps;
}