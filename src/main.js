import { bubble_sort } from "./algorithms/bubble_sort.js";
import { insertion_sort } from "./algorithms/insertion_sort.js";
import { animate } from "./visualiser.js";

const data = [5,4,2,1];
animate(data, insertion_sort(data));