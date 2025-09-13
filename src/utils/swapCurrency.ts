import { Dispatch, SetStateAction } from 'react';

export function swapCurrency(
  setFromCurrency: Dispatch<SetStateAction<string>>,
  fromCurrency: string,
  setToCurrency: Dispatch<SetStateAction<string>>,
  toCurrency: string,
  setResult: Dispatch<SetStateAction<string>>
) {
  setFromCurrency(toCurrency);
  setToCurrency(fromCurrency);
  setResult('');
}
