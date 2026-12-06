// ヒープソートを行う関数
export function* heapSort(input: readonly number[]): Generator<number[], void, unknown>{
    const values = [...input];

    function* siftDown(root: number, size: number): Generator<number[], void, unknown>{
        while(true){
            const left = 2 * root + 1;
            const right = 2 * root + 2;
            let smallest = root;

            if(left < size && values[left] < values[smallest]){
                smallest = left;
            }
            if(right < size && values[right] < values[smallest]){
                smallest = right;
            }
            if(smallest === root){
                return;
            }

            [values[root], values[smallest]] = [values[smallest], values[root]];

            yield [...values];

            root = smallest;
        }
    }

    for(let root = Math.floor(values.length / 2) - 1; root >= 0; root--){
        yield* siftDown(root, values.length);
    }

    for(let end = values.length - 1; end > 0; end--){
        [values[0], values[end]] = [values[end], values[0]];

        yield [...values];

        yield* siftDown(0, end);
    }
}