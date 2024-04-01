import { atomWithStorage } from "jotai/utils";

const isSidebarOpen = atomWithStorage("IS_SIDEBAR", true);
//fix any
const selectedItems = atomWithStorage<any[]>('DISHES', [])

const atoms = {
  isSidebarOpen,
  selectedItems
};

export default atoms;
