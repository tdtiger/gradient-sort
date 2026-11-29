// インサーションソートを行う関数
export function* insertionSort(input: readonly number[]): Generator<number[], void, unknown>{
    const values = [...input];

    for(let i = 1; i < values.length; i++){
        const x = values[i];
        let j = i;
        
        while(j > 0 && values[j - 1] < x){
            values[j] = values[j - 1];
            j -= 1;
        }
        values[j] = x;

        yield [...values];
    }
}