import { useEffect } from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor
} from "react-native-reanimated";
import { colors } from "@/styles/colors";
import { styles } from "./styles";

export function ConvertButton({ onPress, disabled }: TouchableOpacityProps) {
  const buttonColor = useSharedValue(disabled ? 0 : 1);

  useEffect(() => {
    buttonColor.value = withTiming(disabled ? 0 : 1, { duration: 300 });
  }, [disabled]);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      buttonColor.value,
      [0, 1],
      [colors.disabled, colors.primary]
    )
  }));

  return (
        <Animated.View style={[styles.convertButton, animatedStyle]}>
        <TouchableOpacity
            style={styles.touchableOpacity}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={styles.swapButtonText}>Converter</Text>
        </TouchableOpacity>
        </Animated.View>
  );
}
