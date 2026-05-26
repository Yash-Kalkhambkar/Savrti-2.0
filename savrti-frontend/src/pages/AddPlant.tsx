import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../lib/api';
import { Leaf, Plus } from 'lucide-react';

export default function AddPlant() {
  const [title, setTitle] = useState('');
  const [plantType, setPlantType] = useState('');
  const [description, setDescription] = useState('');
  const [condition, setCondition] = useState('GOOD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await apiFetch('/plants', {
        method: 'POST',
        body: JSON.stringify({
          title,
          plantType,
          description,
          condition,
          availabilityStatus: 'AVAILABLE'
        })
      });
      navigate('/my-listings');
    } catch (err: any) {
      setError(err.message || 'Failed to add plant');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <h1 className="font-heading text-4xl font-bold text-on-surface mb-2">Add to Your Collection</h1>
        <p className="text-on-surface-variant">Document a new specimen for your personal garden log or to share with the community exchange.</p>
      </div>

      {error && (
        <div className="p-4 bg-error-container text-on-error-container border border-ink rounded-lg mb-8">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative">
        <section className="bg-surface-container-lowest border border-outline p-6 md:p-8 flex flex-col gap-6" style={{boxShadow: 'inset 0 0 0 1px var(--color-outline-variant)'}}>
          <h2 className="font-heading text-2xl text-on-surface flex items-center gap-2">
            <Leaf className="text-secondary" /> Specimen Details
          </h2>
          
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              <label className="font-heading text-xs font-semibold text-on-surface-variant mb-2 uppercase">Plant Name / Nickname</label>
              <input 
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="ruled-input text-lg text-on-surface placeholder:text-outline-variant" 
                placeholder="e.g. Monstera Deliciosa" 
              />
            </div>
            <div className="flex flex-col">
              <label className="font-heading text-xs font-semibold text-on-surface-variant mb-2 uppercase">Species / Category</label>
              <div className="relative">
                <input 
                  required
                  value={plantType}
                  onChange={e => setPlantType(e.target.value)}
                  className="ruled-input herbarium-tag w-full bg-surface-container-low text-on-surface placeholder:text-outline-variant py-2" 
                  placeholder="Houseplant, Succulent, etc." 
                />
              </div>
            </div>
            <div className="flex flex-col">
              <label className="font-heading text-xs font-semibold text-on-surface-variant mb-2 uppercase">Description / Notes</label>
              <textarea 
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={3}
                className="ruled-input text-base text-on-surface resize-none placeholder:text-outline-variant" 
                placeholder="Details about growth, quirks, or exchange preferences..." 
              />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline p-6 md:p-8 flex flex-col gap-6" style={{boxShadow: 'inset 0 0 0 1px var(--color-outline-variant)'}}>
          <h2 className="font-heading text-2xl text-on-surface flex items-center gap-2">
            <Leaf className="text-secondary" /> Current Condition
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${condition === 'GOOD' ? 'bg-surface-container border-ink' : 'bg-surface-container-lowest border-outline-variant hover:bg-surface'}`}>
              <input type="radio" name="condition" value="GOOD" checked={condition === 'GOOD'} onChange={e => setCondition(e.target.value)} className="mt-1 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-sm mb-1">Good / Thriving</span>
                <span className="text-sm text-on-surface-variant">Vigorous growth, ready for exchange.</span>
              </div>
            </label>
            <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${condition === 'FAIR' ? 'bg-surface-container border-ink' : 'bg-surface-container-lowest border-outline-variant hover:bg-surface'}`}>
              <input type="radio" name="condition" value="FAIR" checked={condition === 'FAIR'} onChange={e => setCondition(e.target.value)} className="mt-1 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-sm mb-1">Fair (Propagating)</span>
                <span className="text-sm text-on-surface-variant">Currently rooting in water or moss.</span>
              </div>
            </label>
            <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${condition === 'POOR' ? 'bg-surface-container border-ink' : 'bg-surface-container-lowest border-outline-variant hover:bg-surface'}`}>
              <input type="radio" name="condition" value="POOR" checked={condition === 'POOR'} onChange={e => setCondition(e.target.value)} className="mt-1 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-sm mb-1">Needs TLC</span>
                <span className="text-sm text-on-surface-variant">Requires rehabilitation or special care.</span>
              </div>
            </label>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            type="submit" 
            disabled={loading}
            className="flex-1 tactile-button bg-primary text-on-primary font-heading font-bold text-lg py-4 px-6 flex justify-center items-center gap-2 disabled:opacity-50"
          >
            <Plus size={24} /> {loading ? 'Adding...' : 'Add to Specimen Log'}
          </button>
          <button 
            type="button"
            onClick={() => navigate('/my-listings')}
            className="flex-1 tactile-button bg-surface-container-lowest text-secondary border border-secondary font-heading font-semibold text-lg py-4 px-6 text-center"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
