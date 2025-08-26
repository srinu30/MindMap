export default function MindMapItem({ map, onEdit, onDelete }) {
  return (
    <div className="p-4 border rounded-md flex justify-between items-center">
      <div>
        <h2 className="font-bold">{map.title}</h2>
        <pre>{JSON.stringify(map.elements, null, 2)}</pre>
      </div>
      <div className="space-x-2">
        <button
          className="bg-yellow-400 px-2 py-1 rounded"
          onClick={() => onEdit(map)}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-2 py-1 rounded"
          onClick={() => onDelete(map._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
