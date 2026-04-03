import '../styles/layout.css';

export default function Layout({ children }) {
  return (
    <main className="layout">
      <div className="card">
        {children}
      </div>
      <div className="bg-circles" aria-hidden="true">
        <span className="circle c1" />
        <span className="circle c2" />
        <span className="circle c3" />
      </div>
    </main>
  );
}
