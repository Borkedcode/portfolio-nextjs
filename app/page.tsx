export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        color: "#333",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
        Hi, I'm <span style={{ color: "#0070f3" }}>Fernando</span> 👋
      </h1>

      <p style={{ maxWidth: "600px", marginBottom: "2rem", fontSize: "1.2rem" }}>
        I'm a passionate web developer building clean and modern websites using{" "}
        <strong>Next.js</strong>.
      </p>

      <a
        href="https://github.com/Borkedcode"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          backgroundColor: "#0070f3",
          color: "white",
          padding: "12px 24px",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Visit My GitHub
      </a>

      <footer style={{ marginTop: "3rem", fontSize: "0.9rem", color: "#777" }}>
        © 2025 Kyeth Fernando. All rights reserved.
      </footer>
    </main>
  );
}
