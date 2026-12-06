import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// クイックソートを行う関数
export function* quickSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    function* sortRange(left: number, right: number): Generator<SortStep, void, unknown>{
        if(left >= right){
            return;
        }

        const pivotIndex = Math.floor((left + right) / 2);
        yield* swap(values, pivotIndex, right);

        const pivot = values[right];

        let boundary = left;

        for(let i = left; i < right; i++){
            if(yield* lessThan(pivot, values[i])){
                yield* swap(values, boundary, i);
                boundary += 1;
            }
        }

        yield* swap(values, boundary, right);

        yield* sortRange(left, boundary - 1);
        yield* sortRange(boundary + 1, right);
    }

    yield* sortRange(0, values.length - 1);
}