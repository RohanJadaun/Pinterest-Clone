import "./PinCard.css";
import { useNavigate } from "react-router-dom";


function PinCard({ pin, onDelete, currentUserId, }) {
    const navigate = useNavigate();

    const isOwner = pin.createdBy?._id === currentUserId;
  return (
  <div className="pin-card">
    <img
      src={pin.imageUrl}
      alt={pin.title}
    />

    <div className="pin-content">
      <h3>{pin.title}</h3>

      <p>{pin.description}</p>

     {isOwner && (
  <div className="pin-actions">
    <button
      className="delete-btn"
      onClick={() => onDelete(pin._id)}
    >
      Delete
    </button>

    <button
      className="edit-btn"
      onClick={() => navigate(`/edit-pin/${pin._id}`)}
    >
      Edit
    </button>
  </div>
)}
    </div>
  </div>
);
}

export default PinCard;