import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";

const AnimatedButton = Animated.createAnimatedComponent(Pressable);

type Props = Pick<PressableProps, "children" | "onPress" | "accessibilityLabel" | "hitSlop"> & {
  style?: StyleProp<ViewStyle>;
};

export function DashboardButton({ style, ...props }: Props) {
  const reduced = useReducedMotion();
  const active = useSharedValue(false);
  const feedback = useAnimatedStyle(() => ({
    opacity: withTiming(active.value ? 0.75 : 1, { duration: 100 }),
    transform: [{ scale: withTiming(active.value && !reduced ? 0.975 : 1, { duration: 120 }) }],
  }));

  return (
    <AnimatedButton
      {...props}
      accessibilityRole="button"
      onPressIn={() => { active.value = true; }}
      onPressOut={() => { active.value = false; }}
      style={[style, feedback]}
    />
  );
}
