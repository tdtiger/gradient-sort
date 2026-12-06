import type { SortStep } from '../types/sort';

// 比較は操作1回とする
export function* lessThan(left: number, right: number): Generator<SortStep, boolean, unknown>{
    const result = left < right;
    
    yield {type: 'compare'};
    
    return result;
}

// 交換は操作2回とする
export function* swap(values: number[], left: number, right: number): Generator<SortStep, void, unknown>{
    if(left === right){
        return;
    }

    const saved = values[left];

    values[left] = values[right];
    yield {type: 'write'};

    values[right] = saved;
    yield {type: 'write', values: [...values]};
}