import { StyleSheet } from "react-native";
import { SelectCountry } from "react-native-element-dropdown";
import { ThemedText } from "../ThemedText";
import { ThemedView } from "../ThemedView";

type option = { label: string; value: string };
type InlineDropdownProps = {
  label: string;
  options: option[];
  selectedOption?: option | null;
  onSelectOption: (option: option) => void;
};

export default function InlineDropdown({
  label,
  options,
  onSelectOption,
  selectedOption,
}: InlineDropdownProps) {
  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    dropdown: {
      margin: 16,
      height: 50,
      width: 150,
      backgroundColor: '#EEEEEE',
      borderRadius: 22,
      paddingHorizontal: 8,
    },
    placeholderStyle: {
      fontSize: 16,
    },
    selectedTextStyle: {
      fontSize: 16,
      marginLeft: 8,
    },
    label: {
        fontWeight: 'bold',
        fontSize: 16,
    }
  });
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <SelectCountry
        data={options}
        valueField={"value"}
        labelField={"label"}
        maxHeight={300}
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        renderLeftIcon={() => null}
        value={selectedOption?.value}
        imageField=""
        onChange={(item: option) => onSelectOption(item)}
      />
    </ThemedView>
  );
}
