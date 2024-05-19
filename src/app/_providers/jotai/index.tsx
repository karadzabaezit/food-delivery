import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

const isSidebarOpen = atom(false);
const isDelivery = atom(false);
const selectedCity = atom("");

const selectedLanguage = atomWithStorage("LANGUAGE", "ru");
const selectedItems = atomWithStorage<any[]>("DISHES", []);

const atoms = {
  isSidebarOpen,
  selectedLanguage,
  selectedItems,
  isDelivery,
  selectedCity,
};

export default atoms;
