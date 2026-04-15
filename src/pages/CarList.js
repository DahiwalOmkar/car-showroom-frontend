import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function CarList() {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState(500000000);

  useEffect(() => {
    axios.get('http://localhost:8000/api/cars/')
      .then(res => {
        setCars(res.data);
        setFilteredCars(res.data);
      });
  }, []);

  useEffect(() => {
    let result = cars;

    if (searchTerm) {
      result = result.filter(car =>
        car.brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (brandFilter) {
      result = result.filter(car => car.brand.name === brandFilter);
    }

    result = result.filter(car => car.price <= maxPrice);

    setFilteredCars(result);
  }, [searchTerm, brandFilter, maxPrice, cars]);

  return (
    <div className="min-h-screen bg-zinc-950 pb-12">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        {/* Search + Filters */}
        <div className="bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <input
              type="text"
              placeholder="Search cars..."
              className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-400"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
            >
              <option value="">All Brands</option>
              {[...new Set(cars.map(c => c.brand.name))].map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>

            <div>
              <label className="block text-zinc-400 text-sm mb-2">Max Price: ₹{(maxPrice/100000).toFixed(0)} Lakh</label>
              <input
                type="range"
                min="500000"
                max="5000000"
                step="100000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <button className="bg-amber-400 text-zinc-950 font-semibold rounded-2xl hover:bg-amber-300 transition-all">
              Show {filteredCars.length} Cars
            </button>
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredCars.map(car => (
            <Link to={`/car/${car.id}`} key={car.id} className="group">
              <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-2">
                <div className="relative">
                  <img 
                    src={car.image || "https://via.placeholder.com/600x400"} 
                    alt={car.model}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-sm px-3 py-1 rounded-2xl">
                    {car.year}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{car.brand.name} {car.model}</h3>
                  <p className="text-amber-400 text-3xl font-bold mt-1">₹{car.price.toLocaleString('en-IN')}</p>
                  <div className="flex gap-4 text-sm text-zinc-400 mt-4">
                    <span>{car.fuel_type}</span>
                    <span>{car.transmission}</span>
                    <span>{car.mileage} kmpl</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarList;