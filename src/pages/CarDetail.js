import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function CarDetail() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    axios.get(`http://localhost:8000/api/cars/${id}/`)
      .then(res => setCar(res.data));
  }, [id]);

  if (!car) return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-3xl text-white">Loading premium experience...</div>
  );

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link to="/cars" className="text-amber-400 hover:text-amber-300 flex items-center gap-2 mb-6">
          ← Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div>
            <img 
              src={car.image || "https://via.placeholder.com/800x600"} 
              alt={car.model}
              className="w-full rounded-3xl shadow-2xl"
            />
            <div className="grid grid-cols-4 gap-4 mt-6">
              {/* You can add more thumbnail images later */}
              <img src={car.image} alt="" className="rounded-2xl cursor-pointer border-2 border-amber-400" />
            </div>
          </div>

          {/* Details Section */}
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-5xl font-bold text-white">{car.brand.name} {car.model}</h1>
                <p className="text-amber-400 text-3xl font-semibold mt-2">₹{car.price.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <span className="bg-emerald-400 text-emerald-950 px-4 py-2 rounded-2xl text-sm font-bold">2024 Model</span>
              </div>
            </div>

            <div className="flex gap-6 mt-8 border-b border-white/10">
              <button onClick={() => setActiveTab('overview')} 
                className={`pb-4 text-lg font-medium ${activeTab === 'overview' ? 'border-b-4 border-amber-400 text-white' : 'text-zinc-400'}`}>
                Overview
              </button>
              <button onClick={() => setActiveTab('specs')} 
                className={`pb-4 text-lg font-medium ${activeTab === 'specs' ? 'border-b-4 border-amber-400 text-white' : 'text-zinc-400'}`}>
                Specifications
              </button>
            </div>

            {activeTab === 'overview' && (
              <div className="mt-8 space-y-8">
                <p className="text-zinc-300 text-lg leading-relaxed">{car.description}</p>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-zinc-900 rounded-3xl p-6 text-center">
                    <p className="text-zinc-400 text-sm">Fuel Type</p>
                    <p className="text-2xl font-semibold text-white mt-1">{car.fuel_type}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-3xl p-6 text-center">
                    <p className="text-zinc-400 text-sm">Transmission</p>
                    <p className="text-2xl font-semibold text-white mt-1">{car.transmission}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-3xl p-6 text-center">
                    <p className="text-zinc-400 text-sm">Mileage</p>
                    <p className="text-2xl font-semibold text-white mt-1">{car.mileage} kmpl</p>
                  </div>
                </div>

                <button 
                  onClick={() => window.location.href = `/booking/${car.id}`}
                  className="w-full py-6 bg-gradient-to-r from-amber-400 to-yellow-400 text-zinc-950 text-2xl font-bold rounded-3xl hover:scale-105 transition-transform shadow-xl">
                  Book Test Drive Now
                </button>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="mt-8 text-zinc-300 space-y-4">
                <p><strong>Year:</strong> {car.year}</p>
                <p><strong>Brand:</strong> {car.brand.name}</p>
                <p><strong>Model:</strong> {car.model}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetail;