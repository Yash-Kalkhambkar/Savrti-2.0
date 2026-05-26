import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api';
import { Plant } from '../types';
import { Leaf, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Browse() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadPlants();
  }, []);

  const loadPlants = async () => {
    try {
      setLoading(true);
      const data: any = await apiFetch('/plants?status=AVAILABLE');
      // Handle Spring Boot pagination response
      const plantsArray = data.content || data || [];
      setPlants(plantsArray);
    } catch (err: any) {
      setError(err.message || 'Failed to load plants');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="font-heading text-4xl font-bold text-primary mb-2">Discover Plants</h1>
          <p className="text-on-surface-variant">Browse local listings to find the perfect addition to your space.</p>
        </div>
      </div>

      {error ? (
        <div className="p-4 bg-error-container text-on-error-container border border-ink rounded-lg mb-8">
          {error}
        </div>
      ) : loading ? (
        <div className="text-center py-20 text-on-surface-variant">Loading plants...</div>
      ) : plants.length === 0 ? (
        <div className="tactile-card p-12 text-center flex flex-col items-center">
          <Leaf size={48} className="text-outline-variant mb-4" />
          <h3 className="font-heading text-xl mb-2">No plants available</h3>
          <p className="text-on-surface-variant">Check back later or add your own to the exchange.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map(plant => (
            <article key={plant.id} className="tactile-card flex flex-col relative p-0 overflow-hidden hover:-translate-y-1 transition-transform">
              <div className="flex-grow flex flex-col p-4">
                <div className="herbarium-tag text-xs text-on-surface-variant mb-1 uppercase tracking-wider">{plant.plantType}</div>
                <h2 className="font-heading text-2xl font-bold text-on-background mb-1">{plant.title}</h2>
                <div className="inline-flex items-center gap-1 bg-surface-bright px-2 py-1 sketch-border w-fit text-xs mb-4">
                  <Leaf size={14} className="text-primary" />
                  <span className="font-semibold">{plant.condition}</span>
                </div>
                
                <p className="text-on-surface-variant mb-4 line-clamp-3 text-sm flex-grow">
                  {plant.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/30 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary-container text-xs flex items-center justify-center text-on-primary-container font-bold uppercase">
                      {plant.owner.name.charAt(0)}
                    </div>
                    <span className="font-heading text-xs font-semibold text-on-surface-variant">by {plant.owner.name}</span>
                  </div>
                  <button 
                    onClick={() => navigate(`/plant/${plant.id}`)}
                    className="tactile-button bg-primary text-on-primary px-4 py-1.5 font-heading text-sm font-semibold hover:bg-surface-tint"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
