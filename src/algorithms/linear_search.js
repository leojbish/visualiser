export function linear_search(input, target) {
    const arr = [...input];
    const steps = [];

    for (let i = 0; i < arr.length; i++) {
        steps.push({type: "compare", i: i, target: target});
        
        if (arr[i] === target) {
            steps.push({type: "found", i: i})
            return steps;
        }
        steps.push({type: "ruled_out", from: i, to: i});
    }

    return steps;
}