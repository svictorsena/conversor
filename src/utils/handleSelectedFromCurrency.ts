import { Dispatch, SetStateAction } from 'react';

export function handleSelectFromCurrency(
    code: string,
    setFromCurrency: Dispatch<SetStateAction<string>>,
    setResult: Dispatch<SetStateAction<string>>,
) {
    setResult('');
    setTimeout(() => {
        setFromCurrency(code); // depois muda o símbolo
    }, 50);
}
