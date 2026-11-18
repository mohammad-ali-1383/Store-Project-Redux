import { createQueryObject } from "../helper/helper";

import { ImSearch } from "react-icons/im";

import styles from "./SearchBox.module.css"

function SearchBox({ search, setSearch, setQuery }) {
  const searchHandler = () => {
    setQuery((query) => createQueryObject(query, { search: search }));
  };

  const changeHandler = (e) => {
    const value = e.target.value.toLowerCase().trim();
    setSearch(value);
    if (value === search) return;
    setQuery((query) => createQueryObject(query, { search: value }));
  };

  return (
    <div className={styles.search}>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={changeHandler}
      />
      <button onClick={searchHandler}>
        <ImSearch />
      </button>
    </div>
  );
}

export default SearchBox;
