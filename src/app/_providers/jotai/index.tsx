import { atomWithStorage } from "jotai/utils";

const isSidebarOpen = atomWithStorage('IS_SIDEBAR', true);

const atoms = {
  isSidebarOpen,
};

export default atoms;
