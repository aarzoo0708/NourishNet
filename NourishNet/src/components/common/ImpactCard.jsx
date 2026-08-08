import Card from './Card';
import '../../styles/impact-card.css';

function ImpactCard({ icon, number, label }) {

    return (
        <Card className="impact-card">

            <div className="impact-icon">
                {icon}
            </div>

            <h3 className="impact-number">
                {number}
            </h3>

            <p className="impact-label">
                {label}
            </p>

        </Card>
    );
}

export default ImpactCard;