import '../../styles/status-badge.css';

function StatusBadge({ status }) {

    const formattedStatus =
        status.charAt(0).toUpperCase() +
        status.slice(1);

    return (
        <span className={`status-badge status-${status.toLowerCase()}`}>
            <span className="status-dot"></span>
            {formattedStatus}
        </span>
    );
}

export default StatusBadge;