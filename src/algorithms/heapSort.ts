import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// ヒープソートを行う関数
export function* heapSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    function* siftDown(root: number, size: number): Generator<SortStep, void, unknown>{
        while(true){
            const left = 2 * root + 1;
            const right = 2 * root + 2;
            let smallest = root;

            if(left < size && (yield* lessThan(values[left], values[smallest]))){
                smallest = left;
            }
            if(right < size && (yield* lessThan(values[right], values[smallest]))){
                smallest = right;
            }
            if(smallest === root){
                return;
            }

            yield* swap(values, root, smallest);
            root = smallest;
        }
    }

    for(let root = Math.floor(values.length / 2) - 1; root >= 0; root--){
        yield* siftDown(root, values.length);
    }

    for(let end = values.length - 1; end > 0; end--){
        yield* swap(values, 0, end);
        yield* siftDown(0, end);
    }
}