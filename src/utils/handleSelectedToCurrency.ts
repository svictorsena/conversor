import { Dispatch, SetStateAction } from 'react';

export function handleSelectToCurrency(
    code: string,
    setToCurrency: Dispatch<SetStateAction<string>>,
    setResult: Dispatch<SetStateAction<string>>,
) {
    setResult(''); // depois muda o símbolo
    setTimeout(() => {
        setToCurrency(code);
    }, 50);
}
