import { useEffect, useReducer } from "react";

const initialState = {
  items: JSON.parse(localStorage.getItem("cart")) || []
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(i => i.id === action.payload.id);

      if (existing) {
        return {
          items: state.items.map(i =>
            i.id === action.payload.id
              ? { ...i, qty: Math.min(i.qty + 1, i.stock) }
              : i
          )
        };
      }

      return {
        items: [...state.items, { ...action.payload, qty: 1 }]
      };
    }

    case "REMOVE":
      return {
        items: state.items.filter(i => i.id !== action.payload)
      };

    case "UPDATE_QTY":
      return {
        items: state.items.map(i =>
          i.id === action.payload.id
            ? { ...i, qty: Math.min(action.payload.qty, i.stock) }
            : i
        )
      };

    default:
      return state;
  }
}

export default function useCart() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  return { cart: state.items, dispatch };
}
