import { profile } from "@/data/profile";

export function Navbar() {
  return (
    <header style={{ borderBottom: "1px solid #1e293b" }}>
      <nav
        className="container"
        style={{
          paddingBlock: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap"
        }}
      >
        <strong>{profile.name}</strong>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}
