import { StyleSheet } from "react-native";
import { colors } from "@/styles/colors";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 23
    },
    label: {
        color: colors.textSecondary,
        fontSize: 16
    },
    amount: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
    },
    rate: {
        color: colors.textSecondary,
        fontSize: 14
    }
})