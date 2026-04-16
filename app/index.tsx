import { Link } from "expo-router";
import { Text, View,Image  } from "react-native";

export default function Index() {
  return (
    <View style={{
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      flex:1
    }}>
    <Image source={require("@/assets/images/img.png")} />
  <Text style={{
  fontSize:40,
  fontWeight:700,
  }}>Kamil Travel</Text>

      {/* <Link href={'/product'}>Product</Link>

      <Link href={'/welcomepge'}>clink here</Link> */}
    </View>
  );
}
