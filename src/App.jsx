import { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import useCart from "./hooks/useCart";
import useDebounce from "./hooks/useDebounce";


export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const { cart, dispatch } = useCart();

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products?limit=20");
      if (!res.ok) throw new Error("Primary API failed");
      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        //if first api breaks through then to fallback different api
        const normalized = data.slice(0, 20).map(item => ({
          id: item.id,
          title: item.title,
          price: item.price,
          category: item.category,
          // since this api only consists of rating and above mentioned info generate the stock value number randomly
          stock: Math.floor(Math.random() * 10) + 1
        }));

        setProducts(normalized);
      } catch {
        setProducts([]);
      }
      throw {err}
    }
  };

  fetchProducts();
}, []);


  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (debouncedSearch) {
      data = data.filter(p =>
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (category) {
      data = data.filter(p => p.category === category);
    }

    if (sort === "low") data.sort((a, b) => a.price - b.price);
    if (sort === "high") data.sort((a, b) => b.price - a.price);

    return data;
  }, [products, debouncedSearch, category, sort]);

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

        <Filters
          products={products}
          search={search}
          category={category}
          sort={sort}
          setSearch={setSearch}
          setCategory={setCategory}
          setSort={setSort}
        />


      <div className="layout">
        <ProductList
        products={filteredProducts}
        dispatch={dispatch}
        cart={cart}
      />
        <Cart cart={cart} dispatch={dispatch} />
      </div>
    </div>
  );
}
