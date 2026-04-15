import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-zinc-950 border-b border-amber-400/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-400 rounded-2xl flex items-center justify-center text-zinc-950 text-3xl">🚗</div>
          <span className="text-3xl font-bold tracking-tighter text-white">CarShowroom</span>
        </Link>

        <div className="flex items-center gap-8 text-lg">
          <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <Link to="/cars" className="hover:text-amber-400 transition-colors">All Cars</Link>
          <Link to="#" className="hover:text-amber-400 transition-colors">Offers</Link>
          <Link to="#" className="hover:text-amber-400 transition-colors">Sell Your Car</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl hover:bg-amber-400 hover:text-zinc-950 transition-all font-medium">
            Book Test Drive
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;