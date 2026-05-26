import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api';
import { Plant } from '../types';
import { Leaf, Plus, Edit, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

export default function MyListings() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) loadMyPlants();
  }, [user]);

  const loadMyPlants = async () => {
    try {
      setLoading(true);
      const data: any = await apiFetch(`/plants?userId=${user?.id}`);
      setPlants(data.content || data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load your plants');
    } finally {
      setLoading(false);
    }
  };

  const deletePlant = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await apiFetch(`/plants/${id}`, { method: 'DELETE' });
      setPlants(plants.filter(p => p.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete');
    }
  };

  return (
    <div>
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="font-heading text-4xl font-bold text-primary mb-2">My Specimen Log</h1>
          <p className="text-on-surface-variant max-w-xl">A curated record of your botanical collection, ready to be nurtured, traded, or shared with the community.</p>
        </div>
        <Link to="/add-plant" className="tactile-button bg-secondary text-on-secondary font-heading font-semibold text-sm px-6 py-3 flex items-center gap-2 flex-shrink-0">
          <Plus size={20} />
          Add New Plant
        </Link>
      </div>

      {error ? (
        <div className="p-4 bg-error-container text-on-error-container border border-ink rounded-lg mb-8">
          {error}
        </div>
      ) : loading ? (
        <div className="text-center py-20 text-on-surface-variant">Loading your listings...</div>
      ) : plants.length === 0 ? (
        <div className="tactile-card p-12 text-center flex flex-col items-center">
          <Leaf size={48} className="text-outline-variant mb-4" />
          <h3 className="font-heading text-xl mb-2">No specimens logged yet</h3>
          <p className="text-on-surface-variant mb-6">Start your collection by adding a plant.</p>
          <Link to="/add-plant" className="text-primary font-bold underline decoration-2 underline-offset-4">Add your first plant</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map(plant => (
            <article key={plant.id} className="tactile-card flex flex-col relative p-4 group">
              <div className="absolute top-4 right-4 flex gap-2">
                <button 
                  onClick={() => deletePlant(plant.id)}
                  className="bg-surface border border-ink rounded-full p-2 text-error hover:bg-error-container transition-colors shadow-sm"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="flex-grow flex flex-col pt-4">
                <div className="herbarium-tag text-xs text-on-surface-variant mb-1 uppercase tracking-wider">{plant.plantType}</div>
                <h2 className="font-heading text-2xl font-bold text-on-surface mb-2">{plant.title}</h2>
                <div className="inline-block px-2 py-0.5 border border-outline-variant bg-surface-container rounded-sm text-xs w-fit mb-4">
                  {plant.condition}
                </div>
                
                <div className="flex justify-between items-end mt-4">
                  <span className={`font-heading text-xs px-3 py-1 rounded-full border ${
                    plant.availabilityStatus === 'AVAILABLE' 
                    ? 'border-secondary bg-secondary/10 text-secondary' 
                    : 'border-outline text-outline bg-surface-variant'
                  }`}>
                    {plant.availabilityStatus === 'AVAILABLE' ? 'Ready to Trade' : 'Unavailable'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
