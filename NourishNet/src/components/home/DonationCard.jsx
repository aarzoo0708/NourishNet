import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import "../../styles/donation-card.css";
import { Link } from "react-router-dom";

function DonationCard({
    id,
    foodName,
    category,
    quantity,
    location,
    pickupTime,
    status,
    image
}) {
  return (
    <div className="donation-card">
      {/* Image */}

      <div className="donation-image">
        <span>{image}</span>

        <div className="donation-category">{category}</div>
      </div>

      {/* Content */}

      <div className="donation-content">
        <div className="donation-header">
          <div>
            <h3>{foodName}</h3>

            <p>{quantity}</p>
          </div>

          <StatusBadge status="available" />
        </div>

        <div className="donation-details">
          <div>
            📍
            <span>{location}</span>
          </div>

          <div>
            ⏰<span>{pickupTime}</span>
          </div>
        </div>

        <Link to={`/donations/${id}`} className="donation-view-button">
          View Donation →
        </Link>
      </div>
    </div>
  );
}

export default DonationCard;
