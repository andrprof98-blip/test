import { View, Text, Image, StyleSheet } from "react-native";
type Cardprops = {
    title: string;
    image: any;
    price: string;
};
export default function Card({ title, image, price }: Cardprops) {
    return (
        <View style={styles.card}>
            <Image style={styles.card__image} source={image}></Image>
            <View style={styles.container__heart}>
                <Text style={styles.card__title}>{title}</Text>

                <Image
                    source={require("../../../assets/images/heart.png")}
                    style={styles.card__heart}
                ></Image>
            </View>

            <Text style={styles.card__price}>{price}</Text>
            <View style={styles.card__container__placedate}>
                <Text style={styles.card__place}> Кременчук</Text>
                <Text style={styles.card__date}> - Сьогодні о 12:52</Text>
            </View>
            <View style={styles.card__speedometer__mileage}>
                <Image
                    source={require("../../../assets/images/speedometer.png")}
                    style={styles.card__speedometer}
                ></Image>
                <Text style={styles.card__mileage}>2004 203 тис.км</Text>
                <View style={styles.card__oilWrepper}>
                    <Image
                        source={require("../../../assets/images/oil.jpg")}
                        style={styles.card__oilImage}
                    ></Image>
                    <Text style={styles.oilInfo}>3l</Text>
                </View>
            </View>
            <View style={styles.card__containerGearboxInfo}>
                <Image
                    source={require("../../../assets/images/gearbox.png")}
                    style={styles.card__gearbox}
                ></Image>
                <Text style={styles.card__gearboxInfo}>Автоматична</Text>
                <View style={styles.card__benzinWrepper}>
                    <Image
                        source={require("../../../assets/images/benzin.png")}
                        style={styles.card__benzinImage}
                    ></Image>
                    <Text style={styles.card__benzinInfo}>газ/бензин</Text>
                </View>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    card: {
        backgroundColor: "white",
        width: 300,
        height: 400,
        marginLeft: 30,
        marginTop: 15,
    },
    card__title: {
        fontSize: 15,
        padding: 10,
        color: "#798283",
        fontWeight: 400,
    },
    card__image: {
        width: "100%",
        height: "60%",
    },
    card__price: {
        fontWeight: "bold",
        color: "black",
        fontSize: 18,
        marginLeft: 10,
    },
    card__heart: {
        width: 15,
        height: 15,
        marginTop: 17,
        marginRight: 10,
    },
    container__heart: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    card__place: {
        color: '"#"#798283""',
        fontWeight: 200,
    },
    card__date: { color: "#798283", fontWeight: 300 },
    card__container__placedate: {
        flexDirection: "row",
        margin: 10,
    },
    card__speedometer__mileage: {
        flexDirection: "row",
        marginLeft: 10,
        gap: 10,
    },
    card__speedometer: {
        width: 15,
        height: 15,
        marginTop: 3,
    },
    card__mileage: {
        color: "#798283",
        fontWeight: 300,
    },
    card__gearboxInfo: { color: "#798283", fontWeight: 300 },
    card__gearbox: { width: 15, height: 15 },
    card__containerGearboxInfo: {
        flexDirection: "row",
        marginTop: 3,
        marginLeft: 10,
        gap: 10,
    },
    card__oilWrepper: {
        flexDirection: "row",

        marginLeft: 20,
        gap: 5,
    },
    card__oilImage: { width: 15, height: 15, marginTop: 3 },
    oilInfo: {
        color: "#798283",
        fontWeight: 300,
    },
    card__benzinWrepper: {
        flexDirection: "row",
        marginLeft: 27,
        gap: 5,
    },
    card__benzinImage: { width: 15, height: 15, marginTop: 3 },
    card__benzinInfo: { color: "#798283", fontWeight: 300 },
});
