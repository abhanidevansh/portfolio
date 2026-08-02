export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-content mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-muted font-mono">
          © {new Date().getFullYear()} Devansh Abhani
        </p>
        <p className="text-sm text-muted">Built with Next.js · Deployed on Vercel</p>
      </div>
    </footer>
  );
}
