import React from "react";

function NotFound() {
  return (
    <div style={{
      textAlign: "center",
      marginTop: 80,
      color: "#283041"
    }}>
      <div style={{
        fontSize: "6rem",
        fontWeight: 800,
        letterSpacing: "-8px",
        marginBottom: "12px",
        lineHeight: 0.9,
        color: "#375cc5"
      }}>
        404
      </div>
      <h1 style={{ fontSize: "2rem", marginBottom: 16 }}>Página no encontrada</h1>
      <p style={{ fontSize: "1.1rem", color: "#687aad" }}>
        La página que buscas no existe, fue movida o la URL es incorrecta.<br />
        <a href="/" style={{
          color: "#4267e5",
          fontWeight: 600,
          textDecoration: "underline",
        }}>Ir a la página principal</a>
      </p>
    </div>
  );
}

export default NotFound;
