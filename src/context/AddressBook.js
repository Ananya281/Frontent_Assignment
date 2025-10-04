import { createContext, useContext, useEffect, useState } from "react";

const AddressBook = createContext();
const KEY = "address_book_v1";

export function AddressBookProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = (data) =>
    setItems((old) => [{ id: crypto.randomUUID(), ...data }, ...old]);

  const update = (id, data) =>
    setItems((old) => old.map((it) => (it.id === id ? { ...it, ...data } : it)));

  const remove = (id) =>
    setItems((old) => old.filter((it) => it.id !== id));

  const get = (id) => items.find((it) => it.id === id);

  return (
    <AddressBook.Provider value={{ items, add, update, remove, get }}>
      {children}
    </AddressBook.Provider>
  );
}

export const useAddressBook = () => useContext(AddressBook);
