import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// インサーションソートを行う関数
export function* insertionSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    for(let i = 1; i < values.length; i++){
        const x = values[i];
        let j = i;
        
        while(j > 0){
            if(!(yield* lessThan(values[j - 1], x))){
                break;
            }

            values[j] = values[j - 1];
            yield {type: 'write'};

            j -= 1;
        }
        values[j] = x;

        yield {type: 'write', values: [...values]};
    }
}