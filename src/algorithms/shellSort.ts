import type { SortStep } from '../types/sort.ts';
import { lessThan, swap } from './operations.ts';

// シェルソートを行う関数
export function* shellSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    for(let gap = Math.floor(values.length / 2); gap > 0; gap = Math.floor(gap / 2)){    
        for(let i = gap; i < values.length; i++){
            const x = values[i];
            let j = i;
        
            while(j >= gap){
                if(!(yield* lessThan(values[j - gap], x))){
                    break;
                }

                values[j] = values[j - gap];
                yield {type: 'write'};

                j -= gap;
            }
            values[j] = x;

            yield {type: 'write', values: [...values]};
        }
    }
}