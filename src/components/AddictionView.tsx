import { StyleSheet, Text, View } from "react-native";
import { Addiction } from "../context/AddictionContext";

export default function AddictionView({ addiction }: { addiction: Addiction }) {
    return (
        <View style={styles.pageContainer}>
            <Text style={styles.title}>{addiction.name}</Text>
            <Text style={styles.daysSober}>Days sober: {addiction.daysSober}</Text>
        </View >
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    title: {
        color: 'white',
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 12,
    },
    daysSober: {
        color: 'white',
        fontSize: 20,
    }
});
