import { View, Text, ScrollView, Image, TouchableOpacity, StatusBar, StyleSheet, Dimensions } from "react-native"
import { Ionicons } from "@expo/vector-icons"

const { width } = Dimensions.get("window")

const images = [
          
  { id: 1, uri: "https://t4.ftcdn.net/jpg/02/81/89/73/360_F_281897358_3rj9ZBSZHo5s0L1ug7uuIHadSxh9Cc75.jpg", height: 200, color: "#E8D5E8" },
  { id: 2, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwgbyyMux75eux99IQWisgsnJe62GqkOtEsw&s", height: 200, color: "#F4C2A1" },
  { id: 3, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxinroorMUbT-DJKH6X534PCmMKWEKwYpj9w&s", height: 160, color: "#D4E8F0" },
  { id: 4, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt6ReSho8d1m28TTtlizFXg5wwfxp7_uQJUw&s", height: 120, color: "#B8E6B8" },
  { id: 5, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0UgfR4-Q66XleleBSg6ywT7qWh0EHoZGf2g&s2", height: 120, color: "#A8D8EA" },
  { id: 6, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT91LizXlnnJE9bdVuCrqpniXVf17N0WbmjnQ&s", height: 120, color: "#F5DEB3" },
  { id: 7, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgAXaheq5NABLpgGc24AlOtGh6ePBdJZPFg&s", height: 200, color: "#E8D5E8" },
  { id: 8, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgp4dx0Mdoo2PFt8-rHUt8Muz_mIMGPT8DvA&s", height: 200, color: "#F4C2A1" },
  { id: 9, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmr6ZqsrxMGdZpRJmtuMsnV05bIpPA6a_6jA&s", height: 160, color: "#D4E8F0" },
  { id: 10, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDuPH-f_sE_ir75xKGh5RJZvix0yZRwHhG1g&s", height: 120, color: "#B8E6B8" },
  { id: 11, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQS5yenKbtzhtyM10wGd933or9rJwSC3RPCg&s", height: 120, color: "#A8D8EA" },
  { id: 12, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD84XcozQuhHvxsL1w0g9Lze3g0osmjyYgog&s", height: 120, color: "#F5DEB3" },
  { id: 13, uri: "https://t4.ftcdn.net/jpg/02/81/89/73/360_F_281897358_3rj9ZBSZHo5s0L1ug7uuIHadSxh9Cc75.jpg", height: 200, color: "#E8D5E8" },
  { id: 14, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwgbyyMux75eux99IQWisgsnJe62GqkOtEsw&s", height: 200, color: "#F4C2A1" },
  { id: 15, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxinroorMUbT-DJKH6X534PCmMKWEKwYpj9w&s", height: 160, color: "#D4E8F0" },
  { id: 16, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt6ReSho8d1m28TTtlizFXg5wwfxp7_uQJUw&s", height: 120, color: "#B8E6B8" },
  { id: 17, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0UgfR4-Q66XleleBSg6ywT7qWh0EHoZGf2g&s2", height: 120, color: "#A8D8EA" },
  { id: 18, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT91LizXlnnJE9bdVuCrqpniXVf17N0WbmjnQ&s", height: 120, color: "#F5DEB3" },
  { id: 19, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgAXaheq5NABLpgGc24AlOtGh6ePBdJZPFg&s", height: 200, color: "#E8D5E8" },
  { id: 20, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgp4dx0Mdoo2PFt8-rHUt8Muz_mIMGPT8DvA&s", height: 200, color: "#F4C2A1" },
  { id: 21, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmr6ZqsrxMGdZpRJmtuMsnV05bIpPA6a_6jA&s", height: 160, color: "#D4E8F0" },
  { id: 22, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDuPH-f_sE_ir75xKGh5RJZvix0yZRwHhG1g&s", height: 120, color: "#B8E6B8" },
  { id: 23, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQS5yenKbtzhtyM10wGd933or9rJwSC3RPCg&s", height: 120, color: "#A8D8EA" },
  { id: 24, uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD84XcozQuhHvxsL1w0g9Lze3g0osmjyYgog&s", height: 120, color: "#F5DEB3" },
]

export default function SavedScreen() {
  const theme = {
    background: "#f5f5f5",
    cardBackground: "#ffffff",
    text: "#000000",
    textSecondary: "#666666",
    accent: "#ff6b6b",
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="dark-content" />

     
      <View style={[styles.header, { backgroundColor: theme.cardBackground }]}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.title, { color: theme.text }]}>Saved</Text>

        <TouchableOpacity>
          <Image source={{ uri: "https://www.shutterstock.com/shutterstock/photos/2332406643/display_1500/stock-vector-female-avtar-flat-design-people-profile-character-icon-2332406643.jpg" }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

     
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          <View style={styles.column}>
            {images
              .filter((_, index) => index % 2 === 0)
              .map((image) => (
                <TouchableOpacity
                  key={image.id}
                  style={[
                    styles.imageCard,
                    {
                      backgroundColor: image.color,
                      height: image.height,
                      marginBottom: 12,
                    },
                  ]}
                >
                  <Image source={{ uri: image.uri }} style={styles.image} resizeMode="cover" />
                </TouchableOpacity>
              ))}
          </View>

          <View style={styles.column}>
            {images
              .filter((_, index) => index % 2 === 1)
              .map((image) => (
                <TouchableOpacity
                  key={image.id}
                  style={[
                    styles.imageCard,
                    {
                      backgroundColor: image.color,
                      height: image.height,
                      marginBottom: 12,
                    },
                  ]}
                >
                  <Image source={{ uri: image.uri }} style={styles.image} resizeMode="cover" />
                </TouchableOpacity>
              ))}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  column: {
    flex: 1,
    marginHorizontal: 6,
  },
  imageCard: {
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
})