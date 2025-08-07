import React from "react";
import styles from './Header.module.css'
import { FaHome } from "react-icons/fa";
import { PiTrademarkBold } from "react-icons/pi";
import { IoWallet } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className={styles.header}>
      {/* لوگو و نام سایت */}
      <div className={styles.logo_container}>
        <div className={styles.logo}>🪙</div>
        <h1 className={styles.title}>Gold Coin</h1>
      </div>

      {/* منوی ناوبری */}
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.nav_link}> <FaHome size={21}/> Home</NavLink>
        <NavLink to="/trade" className={styles.nav_link}><PiTrademarkBold size={21}/>Trade</NavLink>
        <NavLink to="/wallet" className={styles.nav_link}><IoWallet size={21}/> Wallet </NavLink>
      </nav>

      {/* دکمه‌های ورود/ثبت‌نام */}
      <div className={styles.authButtons}>
        <Link to="/login">
          <button className={styles.login_button}>Login<FaArrowRight/></button>
        </Link>
      </div>
    </header>
  );
};


export default Header;