// src/components/Footer.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4">
      <div className="container">
        <div className="row">

          {/* Column 1 */}
          <div className="col-md-4 mb-3">
            <h5>About Us</h5>
            <p>We are dedicated to bringing style, comfort, and functionality into your home through high-quality furniture. Our collection features carefully crafted pieces designed to suit modern and classic tastes alike, ensuring every space feels warm and inviting. We prioritize durability, affordability, and customer satisfaction, helping you create a home that reflects your personality and lifestyle.
            </p>
          </div>

          {/* Column 2 */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-white text-decoration-none">Products</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>
            <p>Email: info@example.com</p>
            <p>Phone: +254 456 7890</p>
            <p>Address: 123 Street, City</p>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="text-center py-3 border-top border-secondary mt-3">
          &copy; {new Date().getFullYear()} ScarXD. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;