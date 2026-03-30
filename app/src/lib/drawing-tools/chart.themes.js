import { background } from "@unovis/ts/components/timeline/style";



export const chartThemes = {
    dark: {
        upColor: 'rgba(38, 166, 154, 0.5)',
        downColor: 'rgba(239, 83, 80, 0.8)',
        wickUpColor: 'rgba(38, 166, 154, 0.5)',
        wickDownColor: '#ef5350',
        background: 'rgba(24, 24, 31, 1)',
        textColor: '#D9D9D9',
        gridColor: '#202020',
        borderColor: '#27293d',
        positionRadius: '4px',
        positionBorderColor: '#f1f1f1',
        positionTextColor: '#dddddd',
        positionBackgroundColor: 'rgba(17, 17, 17, 0.51)',
        watermarkTextColor: 'rgba(255, 255, 255, 0.5)',
    },
    light: {
        upColor: '#26a69a',
        downColor: '#ef5350',
        wickUpColor: '#26a69a',
        wickDownColor: '#ef5350',
        background: 'rgba(255, 255, 255, 0.0)',
       // background: '#FFFFFF',
        textColor: '#131722',
        gridColor: '#fafafa',
        borderColor: '#dddddd',
        //positionTextColor: '#404040',
       // positionBackgroundColor: '#fdfdfd',
        positionRadius: '6px',
        positionBorderColor: '#aaa',
        positionTextColor: '#404040',
        positionBackgroundColor: 'rgba(244, 244, 244, 0.7)',
        watermarkTextColor: 'rgba(0, 0, 0, 0.3)',
    }
}