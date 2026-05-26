import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiFetch } from '../lib/api';
import { Plant, TradeRequest } from '../types';
import { Leaf, Send, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../components/AuthContext';

export default function PlantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  useEffect(() => {
    loadPlant();
  }, [id]);

  const loadPlant = async () => {
    try {
      const data: Plant = await apiFetch(`/plants/${id}`);
      setPlant(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load plant details');
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async () => {
    setRequestLoading(true);
    setError('');
    
    try {
      await apiFetch('/requests', {
        method: 'POST',
        body: JSON.stringify({ plantId: plant?.id })
      });
      setRequestSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send request');
    } finally {
      setRequestLoading(false);
    }
  };

  if (loading) return <div className="py-20 text-center text-on-surface-variant">Loading specimen...</div>;
  if (!plant) return <div className="py-20 text-center text-error font-bold">Could not load plant.</div>;

  const isOwner = user?.id === plant.owner.id;

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-8 flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-heading font-semibold text-sm"
      >
        <ArrowLeft size={16} /> Back to Browse
      </button>

      {error && (
        <div className="mb-6 p-4 bg-error-container text-on-error-container border border-ink rounded flex items-center gap-3">
          <AlertCircle size={20} /> {error}
        </div>
      )}

      {requestSuccess && (
        <div className="mb-6 p-4 bg-primary-container text-on-primary-container border border-ink rounded flex items-center gap-3">
          <Leaf size={20} /> Request sent successfully! The owner will review it soon.
        </div>
      )}

      <div className="tactile-card p-0 flex flex-col md:flex-row overflow-hidden">
        {/* Visual Canvas Area */}
        <div className="w-full md:w-1/2 bg-surface-container border-b md:border-b-0 md:border-r border-ink flex flex-col items-center justify-center p-12 min-h-[300px]">
          <Leaf size={120} className="text-primary opacity-20 mb-6" />
          <div className="font-heading text-lg text-on-surface-variant italic">Specimen visual representation</div>
        </div>
        
        {/* Details Area */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col h-full">
          <div className="herbarium-tag text-xs font-mono text-on-surface-variant mb-2 uppercase tracking-wider">{plant.plantType}</div>
          <h1 className="font-heading text-4xl font-bold text-on-background mb-4">{plant.title}</h1>
          
          <div className="inline-flex items-center gap-2 bg-surface-bright border border-outline-variant px-3 py-1.5 w-fit text-sm mb-6">
            <span className="font-semibold text-on-surface">Condition:</span>
            <span className="text-on-surface-variant">{plant.condition}</span>
          </div>
          
          <div className="mb-8">
            <h3 className="font-heading text-xs font-bold text-outline-variant uppercase mb-2">Description / Notes</h3>
            <p className="text-on-surface-variant font-sans text-base leading-relaxed whitespace-pre-wrap">{plant.description}</p>
          </div>
          
          <div className="mb-8 pt-6 border-t border-outline-variant border-dashed">
            <h3 className="font-heading text-xs font-bold text-outline-variant uppercase mb-3">Owner Details</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-ink rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold">
                {plant.owner.name.charAt(0)}
              </div>
              <div>
                <div className="font-heading font-semibold text-on-surface">{plant.owner.name}</div>
                <div className="text-xs text-on-surface-variant">Community Member</div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6">
            {!isOwner && plant.availabilityStatus === 'AVAILABLE' && !requestSuccess && (
              <button 
                onClick={handleRequest}
                disabled={requestLoading}
                className="w-full tactile-button bg-primary text-on-primary font-heading font-bold text-lg py-4 px-6 flex justify-center items-center gap-2 disabled:opacity-50"
              >
                <Send size={20} />
                {requestLoading ? 'Sending...' : 'Request Trade'}
              </button>
            )}
            
            {isOwner && (
              <div className="w-full p-4 border border-outline-variant bg-surface-container text-center rounded text-on-surface-variant text-sm font-heading">
                This is your listing. Edit capabilities coming soon.
              </div>
            )}
            
            {!isOwner && plant.availabilityStatus === 'UNAVAILABLE' && (
              <div className="w-full p-4 border border-outline-variant bg-surface-container text-center rounded text-on-surface-variant text-sm font-heading">
                This specimen is currently unavailable for trade.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
