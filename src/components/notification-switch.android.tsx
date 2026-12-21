import type { SwitchProps } from "@expo/ui";
import { Host, Switch } from "@expo/ui/jetpack-compose";
import { semantics } from "@expo/ui/jetpack-compose/modifiers";

import { colors } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

export function NotificationSwitch({
  label,
  value,
  disabled,
  onValueChange,
}: SwitchProps) {
  const { dark } = usePalette();
  return (
    <Host matchContents colorScheme={dark ? "dark" : "light"}>
      <Switch
        modifiers={[semantics({ contentDescription: label })]}
        colors={{
          checkedTrackColor: colors.accent,
          checkedThumbColor: colors.surface,
        }}
        value={value}
        enabled={!disabled}
        onCheckedChange={onValueChange}
      />
    </Host>
  );
}
