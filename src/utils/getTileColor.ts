// 選択された色を基準に、白or黒を混ぜてグラデーションを作るユーティリティ関数
export function getTileColor(baseColor: string, value: number): string{
    if(value >= 60){
        const whiteAmount = ((value - 60) / 30) * 80;
        
        return `color-mix(in srgb, ${baseColor}, white ${whiteAmount}%)`;
    }
    else{
        const blackAmount = ((60 - value) / 30) * 50;

        return `color-mix(in srgb, ${baseColor}, black ${blackAmount}%)`;
    }
}