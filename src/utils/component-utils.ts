import { TebComboBoxOption } from "./types";

export const isEqualArray = (
  arr1: TebComboBoxOption[] | null | undefined,
  arr2: TebComboBoxOption[] | null | undefined,
): boolean => {
  if (arr1 === arr2) return true;
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false;
  if (arr1.length !== arr2.length) return false;

  for (let i = 0; i < arr1.length; i++) {
    const item1 = arr1[i];
    const item2 = arr2[i];

    if (item1.id!== item2.id || item1.label !== item2.label ||item1.selected !== item2.selected) {
      return false;
    }
  }
  return true;
}; 