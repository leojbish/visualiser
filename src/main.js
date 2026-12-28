import { bubble_sort } from "./algorithms/bubble_sort.js";
import { insertion_sort } from "./algorithms/insertion_sort.js";
import { linear_search } from "./algorithms/linear_search.js";
import { binary_search } from "./algorithms/binary_search.js";
import { animate } from "./visualiser.js";

function randomArray(length, min, max) {
    return Array.from({ length }, () =>
        Math.floor(Math.random() * (max - min + 1)) + min
    );
}

const data = randomArray(30, 1, 15);
const target = data[Math.floor(Math.random() * data.length)];
// data.sort((a, b) => a - b);
// animate(data, binary_search(data, target));
animate(data, insertion_sort(data));
