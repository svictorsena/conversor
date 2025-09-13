import { TouchableOpacity, Text, TouchableOpacityProps, TextProps } from "react-native";
import { styles } from './styles'

type Props = TouchableOpacityProps & {
    variant: string,
    title: string,
    isSelected: boolean
}

export function Button({variant = 'primary', title, isSelected, ...rest}: Props) {
    return (
        <TouchableOpacity style={[
            styles.button,
            isSelected && (variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary)
        ]} {...rest}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    )
}