import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// ボゴソートを行う関数
export function* bogoSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    while(true){
        let sorted = true;

        for(let i = 1; i < values.length; i++){
            if(yield* lessThan(values[i - 1], values[i])){
                sorted = false;
                break;
            }
        }

        if(sorted){
            return;
        }

        for(let i = values.length - 1; i > 0; i--){
            const j = Math.floor(Math.random() * (i + 1));

            yield* swap(values, i, j);
        }
    }
}