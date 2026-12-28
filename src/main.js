import { bubble_sort } from "./algorithms/bubble_sort.js";
import { animate } from "./visualiser.js";

const data = [5,4,2,1];
animate(data, bubble_sort(data));