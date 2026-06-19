const Footer = () => {
  return (
    <footer
      style={{
        background: "#172337",
        color: "#fff",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
  
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "30px",
          padding: "40px 50px",
          borderBottom: "1px solid #454d5e",
        }}
      >
        <div>
          <h4 style={{ color: "#878787" }}>ABOUT</h4>
          <p>Contact Us</p>
          <p>About Us</p>
          <p>Careers</p>
          <p>Flipkart Stories</p>
          <p>Press</p>
          <p>Corporate Information</p>
        </div>

        <div>
          <h4 style={{ color: "#878787" }}>GROUP COMPANIES</h4>
          <p>Myntra</p>
          <p>Cleartrip</p>
          <p>Shopsy</p>
        </div>

        <div>
          <h4 style={{ color: "#878787" }}>HELP</h4>
          <p>Payments</p>
          <p>Shipping</p>
          <p>Cancellation & Returns</p>
          <p>FAQ</p>
          <p>Report Infringement</p>
        </div>

        <div>
          <h4 style={{ color: "#878787" }}>CONSUMER POLICY</h4>
          <p>Cancellation & Returns</p>
          <p>Terms Of Use</p>
          <p>Security</p>
          <p>Privacy</p>
          <p>Sitemap</p>
        </div>

        <div>
          <h4 style={{ color: "#878787" }}>Mail Us:</h4>

          <p>
            Flipkart Internet Private Limited,
            Buildings Alyssa,
            Begonia & Clove Embassy Tech Village,
            Outer Ring Road,
            Bengaluru, Karnataka,
            560103, India
          </p>
        </div>

        <div>
          <h4 style={{ color: "#878787" }}>Registered Office Address:</h4>

          <p>
            Flipkart Internet Private Limited,
            Buildings Alyssa,
            Begonia & Clove Embassy Tech Village,
            Bengaluru, Karnataka,
            560103, India
          </p>

          <p>Telephone: 044-45614700</p>
        </div>
      </div>

    
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          gap: "15px",
        }}
      >
        <div>🛍 Become a Seller</div>

        <div>📢 Advertise</div>

        <div>🎁 Gift Cards</div>

        <div>❓ Help Center</div>

        <div>© 2026 Flipkart Clone | All Rights Reserved</div>

        <div>
          💳 Visa | MasterCard | RuPay | UPI
        </div>
      </div>
    </footer>
  );
};

export default Footer;