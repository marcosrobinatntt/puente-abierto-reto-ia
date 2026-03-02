import React from "react";
import Navbar from "./Navbar.jsx";

function Layout({ children }) {
  return (
    <div className="layout-root">
      <Navbar />
      <main className="main-content" style={{
        minHeight: 'calc(100vh - 120px)',
        padding: '32px 0',
        width: '100%',
        margin: '0 auto',
        maxWidth: 1100
      }}>
        {children}
      </main>
      <footer style={{
        padding: "18px 0",
        textAlign: "center",
        color: "#7b8190",
        background: "#eef0f6",
        fontWeight: 500,
        letterSpacing: .2,
        fontSize: 15
      }}>
        &copy; {new Date().getFullYear()} Puente Abierto — Plataforma educativa profesional
      </footer>
    </div>
  );
}

export default Layout;
