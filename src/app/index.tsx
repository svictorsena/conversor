import { Button } from '@/components/button';
import { ConvertButton } from '@/components/convertButton';
import { Input } from '@/components/input';
import { OfflineContainer } from '@/components/offlineContainer';
import { ResultCard } from '@/components/resultCard';
import { currencies } from '@/constants/currencies';
import { exchangeRateApi } from '@/services/api';
import { styles } from '@/styles';
import { colors } from '@/styles/colors';
import { convertCurrency } from '@/utils/convertCurrency';
import { swapCurrency } from '@/utils/swapCurrency';
import NetInfo from '@react-native-community/netinfo';
import { useEffect, useRef, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { handleSelectFromCurrency } from '@/utils/handleSelectedFromCurrency';
import { handleSelectToCurrency } from '@/utils/handleSelectedToCurrency';

export default function Index() {
    const [amount, setAmount] = useState('');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('BRL');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [exchangeRate, setExchangeRate] = useState(null);
    const [isConnected, setIsConnected] = useState(true);
    
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setIsConnected(!!(state.isConnected && state.isInternetReachable));
        });
        return () => unsubscribe();
    }, []);

    async function fetchExchangeRate() {
        if (!amount) return;
        const data = await exchangeRateApi(fromCurrency);
        const rate = data.conversion_rates[toCurrency];
        setExchangeRate(rate);
        if (amount) setResult(convertCurrency(amount, rate));
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <OfflineContainer isConnected={isConnected} />
            <ScrollView style={styles.scrollView}>
                <View style={styles.content}>
                    <StatusBar backgroundColor={colors.background} barStyle="light-content" />
                    <View style={styles.header}>
                        <Text style={styles.title}>Conversor de Moedas</Text>
                        <Text style={styles.subTitle}>
                            Converta valores entre diferentes moedas
                        </Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.label}>De:</Text>
                        <View style={styles.currencyGrid}>
                            {currencies.map((currency) => (
                                <Button
                                    key={currency.code}
                                    variant="primary"
                                    title={currency.code}
                                    onPress={() => handleSelectFromCurrency(currency.code, setFromCurrency, setResult)}
                                    isSelected={fromCurrency === currency.code}
                                />
                            ))}
                        </View>
                        <Input
                            value={amount}
                            label="Valor:"
                            onChangeText={(e) => {setAmount(e); setResult('')}}
                            keyboardType="numeric"
                        />
                        <TouchableOpacity style={styles.swapButton} onPress={() => swapCurrency(setFromCurrency, fromCurrency, setToCurrency, toCurrency, setResult)}>
                            <Text style={styles.swapButtonText}>↑↓</Text>
                        </TouchableOpacity>

                        <Text style={styles.label}>Para:</Text>
                        <View style={styles.currencyGrid}>
                            {currencies.map((currency) => (
                                <Button
                                    key={currency.code}
                                    variant="secondary"
                                    title={currency.code}
                                    onPress={() => handleSelectToCurrency(currency.code, setToCurrency, setResult)}
                                    isSelected={toCurrency === currency.code}
                                />
                            ))}
                        </View>
                    </View>
                    <ConvertButton onPress={fetchExchangeRate} disabled={!isConnected || !amount} />
                    {result && (
                        <ResultCard
                            exchangeRate={exchangeRate}
                            result={result}
                            fromCurrency={fromCurrency}
                            toCurrency={toCurrency}
                            currencies={currencies}
                        />
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
