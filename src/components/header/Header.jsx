import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header2.module.scss";

const Header = () => {
  return (
    <div className={styles.headerBg}>
      <div className={styles.header}> 
        <div className={styles.logo}>
          <Link to="/" style={{textDecoration: "none"}}>
            <h2>
              e<span>Shop</span>.
            </h2>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
