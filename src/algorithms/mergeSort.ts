import type { SortStep } from '../types/sort.ts';
import { lessThan } from './operations.ts';

// マージソートを行う関数
export function* mergeSort(input: readonly number[]): Generator<SortStep, void, unknown>{
    const values = [...input];

    function* sortRange(left: number, right: number):  Generator<SortStep, void, unknown>{
        if(left >= right){
            return;
        }

        const middle = Math.floor((left + right) / 2);

        yield* sortRange(left, middle);
        yield* sortRange(middle+ 1, right);

        const merged: number[] = [];
        let i = left;
        let j = middle + 1;

        while(i <= middle && j <= right){
            if(yield* lessThan(values[i], values[j])){
                merged.push(values[j]);
                j += 1;
            }
            else{
                merged.push(values[i]);
                i += 1;
            }

            yield {type: 'write'};
        }

        while(i <= middle){
            merged.push(values[i]);
            i += 1;

            yield {type: 'write'};
        }

        while(j <= right){
            merged.push(values[j]);
            j += 1;

            yield {type: 'write'};
        }

        for(let k = 0; k < merged.length; k++){
            values[left + k] = merged[k];

            if(k === merged.length - 1){
                yield {type: 'write', values: [...values]};
            }
            else{
                yield {type: 'write'};
            }
        }
    }

    yield* sortRange(0, values.length - 1);
}