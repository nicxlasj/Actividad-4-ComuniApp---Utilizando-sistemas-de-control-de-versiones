import { db } from "../firebase";
import {
  collection, addDoc, getDocs, doc,
  updateDoc, deleteDoc, onSnapshot,
  query, orderBy
} from "firebase/firestore";

const col = collection(db, "services");

export const getItems = (callback) => {
  const q = query(col);
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    console.log('iteems');
    console.log(items);
    callback(items);
  });
};

export const createItem = (data) => {
  return addDoc(col, { ...data });
};

export const updateItem = (id, data) => {
  return updateDoc(doc(db, "items", id), data);
};

export const deleteItem = (id) => {
  return deleteDoc(doc(db, "items", id));
};