import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// セレクションソートを行う関数
export function* selectionSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    for(let end = values.length - 1; end > 0; end--){
        let minIndex = end;

        for(let i = 0; i < end; i++){
            if(yield* lessThan(values[i], values[minIndex])){
                minIndex = i;
            }
        }

        yield* swap(values, minIndex, end);
    }
}