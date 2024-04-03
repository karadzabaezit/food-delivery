import { atomWithStorage } from "jotai/utils";

const isSidebarOpen = atomWithStorage("IS_SIDEBAR", true);
const selectedLanguage = atomWithStorage("LANGUAGE", "ru");
//fix any
const selectedItems = atomWithStorage<any[]>("DISHES", []);

const atoms = {
  isSidebarOpen,
  selectedLanguage,
  selectedItems,
};

export default atoms;
