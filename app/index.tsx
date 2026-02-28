import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container} >

      <Text style={styles.content}>Edit app/index.tsx to edit this screen.Hellooo</Text>
      <Text>Helllo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#9a6464",
  },
  content:{
    fontSize:12,

  }
})