import { createContext, useContext, useState } from 'react';
import { store } from '@/config/store';

const OrderListContext = createContext(null);

export function OrderListProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const addItem = (product, mode = 'retail') => {
    setItems((prev) => {
      const key = `${product.name}-${mode}`;
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          name: product.name,
          mode,
          unit: mode === 'wholesale' ? product.bulkUnit : product.unit,
          price: mode === 'wholesale' ? product.bulkPrice : product.price,
          img: product.img,
          qty: 1,
        },
      ];
    });
  };

  const updateQty = (key, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const clearList = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const estimatedTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const buildMessage = () => {
    if (!items.length) return `Hello ${store.owner}, I would like to inquire about products at ${store.name}.`;
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.mode.toUpperCase()} - ${item.unit}) x ${item.qty} = ₹${(
          item.price * item.qty
        ).toLocaleString('en-IN')}`
    );
    return `Hello ${store.owner},\nI would like to order from ${store.name}:\n\n${lines.join(
      '\n'
    )}\n\nEstimated Total: ₹${estimatedTotal.toLocaleString('en-IN')}\nPlease confirm availability and final rate.`;
  };

  return (
    <OrderListContext.Provider
      value={{
        items,
        open,
        setOpen,
        addItem,
        updateQty,
        clearList,
        totalCount,
        estimatedTotal,
        buildMessage,
      }}
    >
      {children}
    </OrderListContext.Provider>
  );
}

export function useOrderList() {
  const ctx = useContext(OrderListContext);
  if (!ctx) throw new Error('useOrderList must be used inside OrderListProvider');
  return ctx;
}
