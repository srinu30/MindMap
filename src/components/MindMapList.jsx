import MindMapItem from './MindMapItem';

export default function MindMapList({ mindmaps, onEdit, onDelete }) {
  return (
    <div className="space-y-4 mt-4">
      {mindmaps.map((map) => (
        <MindMapItem key={map._id} map={map} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
