export function binary_search(input, target) {
    const arr = [...input];
    const steps = [];
    let high = arr.length - 1;
    let mid;
    let low = 0;

    while (high >= low) {
        mid = low + Math.floor((high - low) / 2);
        steps.push({type: "compare", i: mid, target: target});

        if (arr[mid] === target) {
            steps.push({type: "found", i: mid});
            return steps;
        }

        if (arr[mid] > target) {
            steps.push({type: "ruled_out", from: mid, to: high});
            high = mid - 1;
        }

        if (arr[mid] < target) {
            steps.push({type: "ruled_out", from: low, to: mid});
            low = mid + 1;
        }
    }

    return steps;
}