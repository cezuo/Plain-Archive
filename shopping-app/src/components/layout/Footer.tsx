export default function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="mx-auto max-w-6xl px-4 py-8 text-xs font-brand text-gray-600">
        <div className="flex flex-col gap-2 font-mono font-normal md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} brand. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">Privacy</a>
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
