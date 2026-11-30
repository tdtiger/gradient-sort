// シェルソートを行う関数
export function* shellSort(input: readonly number[]): Generator<number[], void, unknown>{
    const values = [...input];

    for(let gap = Math.floor(values.length / 2); gap > 0; gap = Math.floor(gap / 2)){    
        for(let i = gap; i < values.length; i++){
            const x = values[i];
            let j = i;
        
            while(j >= gap && values[j - gap] < x){
                values[j] = values[j - gap];
                j -= gap;
            }
            values[j] = x;

            yield [...values];
        }
    }
}