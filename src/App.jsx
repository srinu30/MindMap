import { useState, useEffect } from 'react';
import MindMapForm from './components/MindMapForm';
import MindMapList from './components/MindMapList';
import { getMindMaps, createMindMap, updateMindMap, deleteMindMap } from './services/api';

export default function App() {
  const [mindmaps, setMindmaps] = useState([]);
  const [editData, setEditData] = useState(null);

  const fetchMindMaps = async () => {
    try {
      const res = await getMindMaps();
      setMindmaps(res.data);
    } catch (err) {
      console.error('Error fetching mindmaps:', err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchMindMaps();
  }, []);

  const handleSubmit = async (data) => {
    try {
      if (editData) {
        await updateMindMap(editData._id, data);
        setEditData(null);
      } else {
        await createMindMap(data);
      }
      fetchMindMaps();
    } catch (err) {
      console.error('Error saving mindmap:', err.response?.data || err.message);
    }
  };

  const handleEdit = (map) => setEditData(map);

  const handleDelete = async (id) => {
    try {
      await deleteMindMap(id);
      fetchMindMaps();
    } catch (err) {
      console.error('Error deleting mindmap:', err.response?.data || err.message);
    }
  };

  return (
    <div className="bg-white min-h-screen">
  <header className="w-full max-w-2xl mx-auto py-6">
    {/* <h1 className="text-4xl font-bold text-white mb-4 text-center justify-center">MindMaps</h1> */}
    <MindMapForm onSubmit={handleSubmit} editData={editData} />
  </header>

  <main className="w-full max-w-2xl mx-auto mt-6 px-2">
    <MindMapList mindmaps={mindmaps} onEdit={handleEdit} onDelete={handleDelete} />
  </main>
</div>

  );
}
