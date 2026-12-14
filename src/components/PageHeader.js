import Navbar from "@/components/Navbar";

// Dark header with the navbar, used on every page except home
export default function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <Navbar />
      <div className="container page-header-text">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}
