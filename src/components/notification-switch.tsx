import type { SwitchProps } from "@expo/ui";
import { Platform, Switch } from "react-native";

import { colors } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

export function NotificationSwitch({ label, ...props }: SwitchProps) {
  const { border } = usePalette();
  return (
    <Switch
      accessibilityLabel={label}
      trackColor={{ false: border, true: colors.accent }}
      {...(Platform.OS === "web" && { activeThumbColor: colors.surface })}
      {...props}
    />
  );
}
