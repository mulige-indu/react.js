const Footer = () => {
  return (
      <footer className="bg-[#111]  text-white px-8 py-10 text-lg">
      <div className="max-w-screen-xl mx-auto flex flex-wrap justify-between gap-5">
        {/* Section 1: Support */}
        <div>
          <h3 className="font-bold mb-3">Support</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Online Help</li>
            <li>Customer Service</li>
            <li>Shipping FAQ</li>
            <li>Warranty</li>
            <li>Xiaomi Exchange</li>
            <li>User Guide</li>
            <li>Laptop Drivers</li>
            <li>Mi Screen Protect</li>
            <li>Mi Extended Warranty</li>
            <li>Mi Complete Protect</li>
            <li>Certification</li>
            <li>Service Centre</li>
            <li>Xiaomi Easy Finance</li>
            <li>Xiaomi Spotify India</li>
          </ul>
        </div>

        {/* Section 2: Shop and Learn */}
        <div>
          <h3 className="font-bold mb-3">SHOP AND LEARN</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Xiaomi Phones</li>
            <li>Redmi Phones</li>
            <li>Tv's</li>
            <li>Laptops and Tablets</li>
            <li>Audio</li>
            <li>Lifestyle</li>
            <li>Smart Home</li>
          </ul>
        </div>

        {/* Section 3: Retail Store */}
        <div>
          <h3 className="font-bold mb-3">RETAIL STORE</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Mi Home</li>
            <li>Mi Authorized Store</li>
            <li>Mi Store Franchise</li>
          </ul>
        </div>

        {/* Section 4: About Us */}
        <div>
          <h3 className="font-bold mb-3">ABOUT US</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Xiaomi</li>
            <li>Privacy Policy</li>
            <li>User Agreement</li>
            <li>Integrity & Compliance</li>
            <li>CSR and Disclosures</li>
            <li>E–Waste Management</li>
            <li>In The Press</li>
            <li>Trust Center</li>
            <li>Culture</li>
            <li>Smartphone Quality</li>
            <li>TV Quality</li>
            <li>Service Quality</li>
            <li>Xiaomi HyperOS</li>
            <li>Join Our Team</li>
          </ul>
        </div>

        {/* Section 5: QR Code & Social */}
        <div className="max-w-xs space-y-6">
          <div>
            <h3 className="font-bold mb-2">Follow Mi</h3>
            <div className="flex space-x-4 text-xl">
              <span className="bg-gray-800 px-2 py-1 rounded-full">📘</span>
              <span className="bg-gray-800 px-2 py-1 rounded-full">❌</span>
              <span className="bg-gray-800 px-2 py-1 rounded-full">📸</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-1">Let's stay in touch</h3>
            <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-transparent px-4 py-2 text-sm outline-none w-full text-white placeholder:text-gray-400"
              />
              <button className="bg-white text-black px-4 py-2 text-sm font-semibold">
                &gt;
              </button>
            </div>
          </div>

          <div className="border border-gray-600 rounded-lg overflow-hidden">
            <div className="flex p-2">
              <img
                src="https://www.freepnglogos.com/uploads/qr-code-png/qr-code-blackberry-code-variant-technology-icons-32.png"
                alt="QR Code"
                className="w-14 h-14 text-black bg-white"
              />
              <div className="ml-3">
                <p className="font-bold text-white">Get mi store app</p>
                <p className="text-gray-400 text-xs">
                  Scan for our up-to-date information for better shopping
                  experience
                </p>
              </div>
            </div>
            <div className="bg-black p-2 text-center border-t border-gray-700">
              <button className="flex items-center gap-2 mx-auto text-white text-sm">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Google_Play_Arrow_logo.svg/2048px-Google_Play_Arrow_logo.svg.png"
                  alt="Google Play"
                  className="w-5 h-5"
                />
                Download on Google play
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-800 pt-4 text-gray-400 text-xs flex flex-wrap justify-between items-center">
        <p>Copyright © 2010 - 2025 Xiaomi. All Rights Reserved</p>
        <div className="flex items-center gap-6">
          <span>Sitemap</span>
          <span>India / English 🌐</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
