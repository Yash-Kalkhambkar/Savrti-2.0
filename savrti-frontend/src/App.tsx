import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider } from './components/AuthContext';
import Browse from './pages/Browse';
import MyListings from './pages/MyListings';
import AddPlant from './pages/AddPlant';
import Requests from './pages/Requests';
import PlantDetail from './pages/PlantDetail';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Browse />} />
        <Route path="/plant/:id" element={<PlantDetail />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/add-plant" element={<AddPlant />} />
        <Route path="/requests" element={<Requests />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

