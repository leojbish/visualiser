export function insertion_sort(input) {
    const arr = [...input];
    const steps = [];

    for (let i = 1; i < arr.length; i++) {
        let j = i - 1;

        while (j >= 0) {
            steps.push({type: "compare", i: j, j: j+1});

            if (arr[j] > arr[j+1]) {
                steps.push({type: "swap", i: j, j: j+1});
                [arr[j], arr[j + 1]] = [arr[j+1], arr[j]];
                j -= 1;
            }
            else {
                break;
            }
        }
    }
    
    steps.push({type: "sorted", from: 0, to: arr.length - 1});
    return steps;
}