import { View, StyleSheet, ScrollView } from "react-native";
import Card from "./components/Card";
import { useWindowDimensions } from "react-native";
export default function MainScreen() {
    const { width } = useWindowDimensions();

    return (
        <ScrollView contentContainerStyle={width >= 700 && styles.card}>
            <Card
                title="продам Volzwagen"
                image={require("@/assets/images/image.webp")}
                price="1200.6555.56 грн"
            ></Card>

            <Card
                title="продам Volzwagen"
                image={require("@/assets/images/image.webp")}
                price="1200.6555.56 грн"
            ></Card>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    card: { flexDirection: "row" },
});
