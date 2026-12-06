import { bubbleSort } from "./bubbleSort";
import { selectionSort } from "./selectionSort";
import { insertionSort } from "./insertionSort";
import { shellSort } from "./shellSort";
import { heapSort } from "./heapSort";
import { quickSort } from "./quickSort";
import { mergeSort } from "./mergeSort";
import { bogoSort } from "./bogoSort";
import type { SortAlgorithm, SortId } from '../types/sort';

// 実装済みのソートを登録
export const algorithms: Partial<Record<SortId, SortAlgorithm>> = {
    bubble: bubbleSort,
    selection: selectionSort,
    insertion: insertionSort,
    shell: shellSort,
    heap: heapSort,
    quick: quickSort,
    merge: mergeSort,
    bogo: bogoSort
};