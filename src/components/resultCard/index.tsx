import { Currency } from '@/constants/currencies';
import { Text, View } from 'react-native';
// import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { styles } from './styles';

type Props = {
    exchangeRate: number | null;
    result: string;
    fromCurrency: string;
    toCurrency: string;
    currencies: Currency[];
};

export function ResultCard({ exchangeRate, result, fromCurrency, toCurrency, currencies }: Props) {
    const toSymbol = currencies.find((currency) => currency.code === toCurrency)?.symbol;

    // const opacity = useSharedValue(result ? 1 : 0);

    // useEffect(() => {
    //     opacity.value = withTiming(result ? 1 : 0);
    // }, [result]);

    // const animatedViewStyle = useAnimatedStyle(() => ({
    //     opacity: opacity.value,
    // }));

    return (
        // <Animated.View style={[styles.container, animatedViewStyle]}>
        <View style={styles.container}>
            <Text style={styles.label}>Resultado:</Text>
            <Text style={styles.amount}>
                {toSymbol} {result}
            </Text>
            <Text style={styles.rate}>
                Taxa de Câmbio: 1 {fromCurrency} = {exchangeRate?.toFixed(4)} {toCurrency}
            </Text>
        </View>
        // </Animated.View>

    );
}
