import { Pressable, Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export default function AnimatedButton({ title, onPress, style }: any) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(0.95))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
    >
      <Animated.View
        style={[
          {
            backgroundColor: '#111827',
            padding: 15,
            borderRadius: 14,
            alignItems: 'center',
          },
          animatedStyle,
          style,
        ]}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}