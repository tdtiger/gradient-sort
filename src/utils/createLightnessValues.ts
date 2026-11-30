// 渡されたcountの数だけ要素を持つ明度の配列を返すうユーティリティ関数
export function createLightnessValues(count: number): number[]{
    if(!Number.isInteger(count) || count < 2){
        throw new Error('要素数は2以上に設定してください。');
    }

    return Array.from({length: count}, (_, index) => 90 - (60 * index) / (count - 1));
}