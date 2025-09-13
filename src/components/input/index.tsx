import { Text, TextInput, View, TextInputProps } from "react-native";
import { styles } from "./styles";

type Props = TextInputProps & {
    label: string
}

export function Input({label, ...rest}: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                {label}
            </Text>
            <TextInput style={styles.input} placeholder="0.00" placeholderTextColor='#94a3b8' {...rest}></TextInput>
        </View>
    )
}