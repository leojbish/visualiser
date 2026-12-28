function replay(input, steps) {
    const arr = [...input];
    
    for (const step of steps) {
        if (step.type == "swap") {
            [arr[step.i], arr[step.j]] = [arr[step.j], arr[step.i]];
        }
    }

    return arr;
}