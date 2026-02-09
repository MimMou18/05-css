import React from "react";
import styles from "./Header.module.css";
const Header = () => {
  return (
    <div className={styles.header}>
      <h3 className={styles.logo}>Mim</h3>
      <button className={styles.button}>login</button>
    </div>
  );
};

export default Header;
