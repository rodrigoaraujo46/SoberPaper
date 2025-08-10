import { Dimensions, ScrollView, StyleSheet, View } from "react-native";
import AddictionView from "./AddictionView";
import { NewAddictionView } from "./NewAddiction";
import { useAddictions } from "../context/AddictionContext";
import { useRef } from "react";

export default function Addictions() {
    const scrollViewRef = useRef<ScrollView>(null);

    const { addictions } = useAddictions();
    return (
        <ScrollView horizontal
            pagingEnabled
            ref={scrollViewRef}
            style={styles.scrollView}
            onContentSizeChange={() => {
                if (scrollViewRef.current) {
                    scrollViewRef.current.scrollTo({
                        x: Dimensions.get('window').width * 2,
                    });
                }
            }}
        >
            <ScrollItemContainer>
                <NewAddictionView />
            </ScrollItemContainer>
            {addictions.map((_, i) => (
                <ScrollItemContainer key={i}>
                    <AddictionView addiction={addictions[addictions.length - i - 1]} />
                </ScrollItemContainer>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: 'plum',
        transform: [{ scaleX: -1 }],
        width: Dimensions.get('window').width,
    },
    scrollItemContainer: {
        transform: [{ scaleX: -1 }],
        justifyContent: 'center',
        width: Dimensions.get('window').width,
    }
});

function ScrollItemContainer({ children }: { children: React.ReactNode }) {
    return (
        <View style={styles.scrollItemContainer}>
            {children}
        </View>
    );
}
