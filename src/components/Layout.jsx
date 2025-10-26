import Navbar from "./Navbar";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout-content">{children}</main>
      <footer className="layout-footer">© {new Date().getFullYear()} Abdallah Hassan. All rights reserved.</footer>
    </div>
  );
};

export default Layout;
