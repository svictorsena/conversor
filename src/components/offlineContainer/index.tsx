import { Text } from "react-native"
import { styles } from "./styles"
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming
} from "react-native-reanimated";
import { useEffect } from "react";

type Props = {
    isConnected: boolean
}

export function OfflineContainer({isConnected}: Props) {
    const opacity = useSharedValue(isConnected ? 0 : 1);

    useEffect(() => {
        opacity.value = withTiming(isConnected ? 0 : 1, { duration: 500 });
    }, [isConnected]);

    const animatedViewStyle = useAnimatedStyle(() => ({
        opacity: opacity.value
    }));

    return (
        <Animated.View style={[styles.offlineContainer, animatedViewStyle]}>
            <Text style={styles.offlineText}>Sem conexão com a internet</Text>
        </Animated.View>
    );
}
