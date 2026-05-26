import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api';
import { Plant, TradeRequest } from '../types';
import { Leaf, Plus, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

export default function Requests() {
  const [receivedRequests, setReceivedRequests] = useState<TradeRequest[]>([]);
  const [sentRequests, setSentRequests] = useState<TradeRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  
  const { user } = useAuth();

  useEffect(() => {
    if (user) loadRequests();
  }, [user]);

  const loadRequests = async () => {
    try {
      setLoading(true);
      // Mock endpoints based on assumption of how one might filter. 
      // The API specifies GET /api/requests?requesterId=1 for sent
      // And we might need to fetch all plants then requests? Wait, API says GET /api/requests -> all requests. 
      // Actually, since I don't know the exact structure for "my incoming", let's fetch all and filter client-side just in case
      // or if API supports it, great. The prompt: "Incoming Requests GET /api/requests?plantId={myPlantId}"
      
      // Load sent requests
      const sentData: any = await apiFetch(`/requests?requesterId=${user?.id}`);
      setSentRequests(sentData.content || sentData || []);
      
      // Load all my plants to get their IDs
      const myPlantsData: any = await apiFetch(`/plants?userId=${user?.id}`);
      const myPlants = myPlantsData.content || myPlantsData || [];
      
      // Load incoming requests (all requests on my plants)
      let allIncoming: TradeRequest[] = [];
      for (const plant of myPlants) {
        const reqData: any = await apiFetch(`/requests?plantId=${plant.id}`);
        const requests = reqData.content || reqData || [];
        allIncoming = [...allIncoming, ...requests];
      }
      setReceivedRequests(allIncoming);
      
    } catch (err: any) {
      setError(err.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, status: 'APPROVED' | 'REJECTED') => {
    try {
      await apiFetch(`/requests/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
      // update state
      setReceivedRequests(prev => prev.map(r => r.id === id ? { ...r, requestStatus: status } : r));
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  const activeRequests = activeTab === 'received' ? receivedRequests : sentRequests;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-4xl font-bold text-primary mb-2">Exchange Requests</h1>
        <p className="text-on-surface-variant">Manage your botanical trades and inquiries.</p>
      </div>

      <div className="flex border-b border-outline-variant mb-8">
        <button 
          className={`px-6 py-3 font-heading font-semibold text-sm relative ${activeTab === 'received' ? 'text-on-surface' : 'text-on-surface-variant'}`}
          onClick={() => setActiveTab('received')}
        >
          Received ({receivedRequests.length})
          {activeTab === 'received' && (
            <div className="absolute -bottom-[2px] left-[10%] w-[80%] h-[3px] bg-ink rounded-[50%_50%_50%_50%/60%_40%_60%_40%]"></div>
          )}
        </button>
        <button 
          className={`px-6 py-3 font-heading font-semibold text-sm relative ${activeTab === 'sent' ? 'text-on-surface' : 'text-on-surface-variant'}`}
          onClick={() => setActiveTab('sent')}
        >
          Sent ({sentRequests.length})
          {activeTab === 'sent' && (
            <div className="absolute -bottom-[2px] left-[10%] w-[80%] h-[3px] bg-ink rounded-[50%_50%_50%_50%/60%_40%_60%_40%]"></div>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-error-container text-on-error-container border border-ink rounded-lg mb-8">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-20 text-on-surface-variant">Loading requests...</div>
      ) : activeRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-24 h-24 mb-6 bg-surface-container-high flex flex-col items-center justify-center border-2 border-dashed border-outline-variant rounded-full">
            <Leaf size={40} className="text-tertiary" />
          </div>
          <h3 className="font-heading text-2xl mb-2">No Requests Yet</h3>
          <p className="text-on-surface-variant max-w-sm">When you list plants or request trades, they'll appear here like seeds ready to sprout.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeRequests.map(req => (
            <div key={req.id} className="tactile-card p-6 flex flex-col">
              <div className="flex gap-4 mb-6">
                {/* Visual placeholder for plant */}
                <div className="w-20 h-20 shrink-0 border border-outline-variant bg-surface-container flex items-center justify-center rounded">
                  <Leaf className="text-primary opacity-50" />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <div className="font-heading text-xs text-on-surface-variant mb-1 uppercase tracking-wider">
                      {activeTab === 'received' ? 'Requested By' : 'Requested From'}
                    </div>
                    <div className="font-heading text-xl text-on-surface mb-2 font-bold">
                      {activeTab === 'received' ? req.requester.name : req.plant.owner.name}
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center px-2 py-1 font-heading text-xs font-bold border rounded ${
                      req.requestStatus === 'PENDING' ? 'border-ink bg-surface-container text-ink' : 
                      req.requestStatus === 'APPROVED' ? 'border-primary bg-primary-container/20 text-primary' : 
                      'border-error bg-error-container text-error'
                    }`}>
                      {req.requestStatus}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mb-6 font-sans text-on-surface-variant bg-surface-container-low p-4 border border-outline-variant border-dashed rounded text-sm italic">
                Request for: {req.plant.title}
              </div>

              {activeTab === 'received' && req.requestStatus === 'PENDING' && (
                <div className="flex gap-4 mt-auto pt-4 border-t border-outline-variant overflow-hidden">
                  <button 
                    onClick={() => handleStatusChange(req.id, 'APPROVED')}
                    className="flex-1 py-2 font-heading font-medium tactile-button bg-primary text-on-primary flex justify-center items-center gap-2"
                  >
                    <CheckCircle size={16} /> Approve
                  </button>
                  <button 
                    onClick={() => handleStatusChange(req.id, 'REJECTED')}
                    className="flex-1 py-2 font-heading font-medium tactile-button bg-secondary text-on-secondary flex justify-center items-center gap-2"
                  >
                    <XCircle size={16} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
