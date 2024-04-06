//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

const useProductItem = () => {
  const [selectedItems, setSelectedItems] = useAtom(atoms.selectedItems);

  const increaseItem = (itemToIncrease: any) => {
    const increasedCount = selectedItems.map((item) =>
      item.id === itemToIncrease.id ? { ...item, count: item.count + 1 } : item,
    );
    setSelectedItems(increasedCount);
  };

  const decreaseItem = (itemToDecrease: any) => {
    const decreaseCount = selectedItems.map((item) => {
      if (itemToDecrease.count === 1) {
        return selectedItems.filter((item) => item.id !== itemToDecrease.id);
      }
      return item.id === itemToDecrease.id ? { ...item, count: item.count - 1 } : item;
    });
    console.log("decreaseCount", decreaseCount);
    setSelectedItems(decreaseCount);
  };

  const addItem = (itemToAdd: any) => {
    const exists = selectedItems.find((item) => item.id === itemToAdd.id);
    if (exists) {
      increaseItem(itemToAdd);
    } else setSelectedItems([...selectedItems, { ...itemToAdd, count: 1 }]);
  };

  const clearItems = () => {
    setSelectedItems([]);
  };

  return { selectedItems, increaseItem, decreaseItem, addItem, clearItems };
};

export default useProductItem;
