import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

const isSidebarOpen = atomWithStorage("IS_SIDEBAR", false);
const selectedLanguage = atomWithStorage("LANGUAGE", "ru");
//fix any
const selectedItems = atomWithStorage<any[]>("DISHES", []);

const isDelivery = atom(false);

const atoms = {
  isSidebarOpen,
  selectedLanguage,
  selectedItems,
  isDelivery,
};

export default atoms;
