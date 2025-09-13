import { StyleSheet } from "react-native";
import { colors } from "@/styles/colors";

export const styles = StyleSheet.create({
    convertButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 20,
    },
    convertButtonDisabled: {
        backgroundColor: colors.disabled,
    },
    touchableOpacity: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    swapButtonText: {
        color: '#ffffff',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600'
    },
})