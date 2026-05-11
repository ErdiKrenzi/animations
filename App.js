// import React, { useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Animated,
//   Pressable,
// } from "react-native";

// export default function App() {
//   const levizja = useRef(new Animated.Value(-120)).current;
//   const opacity = useRef(new Animated.Value(0)).current;

//   const fshehNotification = () => {
//     Animated.parallel([
//       Animated.timing(levizja, {
//         toValue: -120,
//         duration: 500,
//         useNativeDriver: true,
//       }),

//       Animated.timing(opacity, {
//         toValue: 0,
//         duration: 500,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   };

//   const shfaqNotification = () => {
//     Animated.parallel([
//       Animated.spring(levizja, {
//         toValue: 0,
//         friction: 6,
//         tension: 80,
//         useNativeDriver: true,
//       }),

//       Animated.timing(opacity, {
//         toValue: 1,
//         duration: 400,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     setTimeout(() => {
//       fshehNotification();
//     }, 3000);
//   };

//   return (
//     <View style={styles.container}>
//       <Animated.View
//         style={[
//           styles.notification,
//           {
//             opacity: opacity,
//             transform: [{ translateY: levizja }],
//           },
//         ]}
//       >
//         <Text style={styles.icon}>✅</Text>

//         <View>
//           <Text style={styles.title}>Sukses!</Text>
//           <Text style={styles.message}>
//             Te dhenat u ruajten me sukses
//           </Text>
//         </View>
//       </Animated.View>

//       <Pressable style={styles.button} onPress={shfaqNotification}>
//         <Text style={styles.buttonText}>
//           Ruaj te dhenat
//         </Text>
//       </Pressable>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#0f172a",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   notification: {
//     position: "absolute",
//     top: 60,

//     flexDirection: "row",
//     alignItems: "center",

//     width: "85%",
//     padding: 18,

//     backgroundColor: "#1e293b",
//     borderRadius: 20,

//     borderWidth: 1,
//     borderColor: "#334155",

//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 8,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 15,

//     elevation: 10,
//   },

//   icon: {
//     fontSize: 32,
//     marginRight: 14,
//   },

//   title: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "700",
//     marginBottom: 4,
//   },

//   message: {
//     color: "#94a3b8",
//     fontSize: 14,
//   },

//   button: {
//     backgroundColor: "#3b82f6",
//     paddingVertical: 16,
//     paddingHorizontal: 28,
//     borderRadius: 18,
//   },

//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "700",
//   },
// });

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Pressable,
} from "react-native";

export default function App() {
  const box1 = useRef(new Animated.Value(0)).current;
  const box2 = useRef(new Animated.Value(0)).current;
  const box3 = useRef(new Animated.Value(0)).current;

  const [visible, setVisible] = useState(false);

  const animateIn = () => {
    Animated.stagger(300, [
      Animated.timing(box1, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(box2, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(box3, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateOut = () => {
    Animated.stagger(300, [
      Animated.timing(box3, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(box2, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(box1, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const toggleBoxes = () => {
    if (visible) {
      animateOut();
    } else {
      animateIn();
    }

    setVisible(!visible);
  };

  const animatedStyle = (animValue, color) => ({
    backgroundColor: color,
    opacity: animValue,
    transform: [
      {
        translateX: animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [-200, 0],
        }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.box, animatedStyle(box1, "tomato")]}
      />

      <Animated.View
        style={[styles.box, animatedStyle(box2, "skyblue")]}
      />

      <Animated.View
        style={[styles.box, animatedStyle(box3, "limegreen")]}
      />

      <Pressable style={styles.button} onPress={toggleBoxes}>
        <Text style={styles.buttonText}>
          {visible ? "Hide Boxes" : "Show Boxes"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  box: {
    width: 100,
    height: 100,
    marginVertical: 10,
    borderRadius: 10,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#222",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});