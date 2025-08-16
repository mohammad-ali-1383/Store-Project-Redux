import { useEffect, useState } from "react";
import {
  filterProducts,
  getInitioalQuery,
  searchProducts,
} from "../helper/helper";
import { useSearchParams } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";

import SearchBox from "../components/SearchBox";
import Card from "../components/Card";
import Loader from "../components/Loader";

import styles from "./PeoductsPage.module.css";
import SideBar from "../components/SideBar";

function ProductsPage() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((store) => store.product);

  const [display, setDisplay] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    setDisplay(products);

    setQuery(getInitioalQuery(searchParams));
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    setSearch(query.search || "");

    let finalProducts = searchProducts(products, query.search);
    finalProducts = filterProducts(finalProducts, query.categoris);
    setDisplay(finalProducts);
  }, [query]);

  return (
    <>
      <SearchBox search={search} setSearch={setSearch} setQuery={setQuery} />
      <div className={styles.container}>
        <div className={styles.products}>
          {loading && <Loader />}
          {display.map((p) => (
            <Card key={p.id} data={p} />
          ))}
        </div>

        <SideBar query={query} setQuery={setQuery} />
      </div>
    </>
  );
}

export default ProductsPage;
