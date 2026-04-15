import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Background Luxury Car Image */}
      <img 
        src="https://picsum.photos/id/1015/1920/1080" 
        alt="Luxury Car"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-12">
        <div className="max-w-xl">
          <p className="text-amber-400 font-medium tracking-[3px] text-sm mb-3">
            PREMIUM AUTOMOTIVE COLLECTION
          </p>
          
          <h1 className="text-7xl md:text-8xl font-bold leading-none text-white">
            Drive Your <span className="text-amber-400">Dream</span>
          </h1>
          
          <p className="mt-6 text-xl text-zinc-300 max-w-md">
            Discover the world's finest automobiles. 
            Each vehicle handpicked for performance, luxury, and distinction.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Link 
              to="/cars"
              className="px-10 py-4 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-lg rounded-3xl transition-all flex items-center gap-3"
            >
              Explore Collection 
              <span className="text-2xl">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle branding on image */}
      <div className="absolute bottom-12 right-12 text-white/30 text-sm tracking-widest">
        LUXE COLLECTION 2026
      </div>
    </div>
  );
}

export default Home;