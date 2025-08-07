import React from "react";
import  "./Footer.css";
import { BsTelegram } from "react-icons/bs";
import { FaInstagram, FaTwitter } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { MdVerifiedUser } from "react-icons/md";


const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Footer Section */}
      <div className="top-footer">
        <div className="footer-section">
          <h3 className="footer-title">Cryptocurrencies</h3>
          <ul className="footer-list">
            <li><a href="#" className="footer-link">Bitcoin</a></li>
            <li><a href="#" className="footer-link">Ethereum</a></li>
            <li><a href="#" className="footer-link">Tether</a></li>
            <li><a href="#" className="footer-link">Ripple</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Services</h3>
          <ul className="footer-list">
            <li><a href="#" className="footer-link">Online Exchange</a></li>
            <li><a href="#" className="footer-link">Wallet</a></li>
            <li><a href="#" className="footer-link">Currency Conversion</a></li>
            <li><a href="#" className="footer-link">Fee Structure</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul className="footer-list">
            <li><a href="#" className="footer-link">Contact Us</a></li>
            <li><a href="#" className="footer-link">FAQ</a></li>
            <li><a href="#" className="footer-link">Terms & Conditions</a></li>
            <li><a href="#" className="footer-link">Tutorials</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Social Media</h3>
          <div className="social-icons">
            <a href="#" className="social-link"><BsTelegram color="#03A9F4"/> Telegram</a>
            <a href="#" className="social-link"><FaInstagram color="#F44336" /> Instagram</a>
            <a href="#" className="social-link"><FaTwitter color="#03A9F4" />Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bottom-footer">
        <p className="copyright">© 2023 Gold Coin - All Rights Reserved</p>
        <div className="trust-badges">
          <span className="badge"><TbLockPassword size={18} color="#4CAF50" /> Secure</span>


          <span className="badge"><MdVerifiedUser color="#4CAF50" size={16}/> Verified</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;