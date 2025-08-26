import { useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

function MindMapForm({ editData, onCreateOrUpdate }) {
  const [title, setTitle] = useState(editData ? editData.title : '');
  const [elements, setElements] = useState(editData ? editData.elements.join(', ') : '');
  const [location, setLocation] = useState({ lat: 19.076, lng: 72.8777 }); // default location

  const handleButtonClick = () => {
    if (title && elements) {
      onCreateOrUpdate({
        title,
        elements: elements.split(',').map((item) => item.trim()),
        location, // save the map location
      });
      setTitle('');
      setElements('');
      alert('MindMap Created!');
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div
      style={{
        padding: '1rem',
        border: '1px solid #ccc',
        borderRadius: '0.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: '1rem',
        backgroundColor: '#f9fafb',
      }}
    >
      {/* Inputs side by side */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          placeholder="MindMap Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            flex: 1,
            padding: '0.5rem',
            borderRadius: '0.25rem',
            border: '1px solid #ccc',
            fontSize: '1rem',
          }}
        />
        <input
          type="text"
          placeholder="Elements (comma separated)"
          value={elements}
          onChange={(e) => setElements(e.target.value)}
          style={{
            flex: 1,
            padding: '0.5rem',
            borderRadius: '0.25rem',
            border: '1px solid #ccc',
            fontSize: '1rem',
          }}
        />
      </div>

      {/* Google Map */}
      <LoadScript googleMapsApiKey="AIzaSyDCphzcVYoa2JwdlC-PFWgOlmvc43ewUOw">
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '300px', borderRadius: '0.5rem' }}
          center={location}
          zoom={12}
          onClick={(e) => setLocation({ lat: e.latLng.lat(), lng: e.latLng.lng() })}
        >
          <Marker position={location} />
        </GoogleMap>
      </LoadScript>

      <button
        type="button"
        onClick={handleButtonClick}
        style={{
          backgroundColor: '#3b82f6',
          color: 'white',
          padding: '0.5rem 1.5rem',
          borderRadius: '0.25rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#2563eb')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#3b82f6')}
      >
        {editData ? 'Update' : 'Create'}
      </button>
    </div>
  );
}

export default function App() {
  const [mindMaps, setMindMaps] = useState([]);

  const handleCreateOrUpdate = (data) => {
    setMindMaps((prev) => [...prev, data]);
    console.log('Created MindMap:', data);
  };

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '2rem auto',
        padding: '1rem',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>MindMap Creator</h1>

      <MindMapForm onCreateOrUpdate={handleCreateOrUpdate} />

      <h2 style={{ marginTop: '2rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
        All MindMaps:
      </h2>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
        {mindMaps.map((map, index) => (
          <li
            key={index}
            style={{
              border: '1px solid #ccc',
              borderRadius: '0.5rem',
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              backgroundColor: '#f3f4f6',
            }}
          >
            <strong>{map.title}</strong>: {map.elements.join(', ')}
            <br />
            Location: Lat {map.location.lat.toFixed(3)}, Lng {map.location.lng.toFixed(3)}
          </li>
        ))}
      </ul>
    </div>
  );
}
