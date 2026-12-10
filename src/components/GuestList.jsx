export default function GuestList({ guests, onSelect }) {
  if (!guests.length) {
    return <p>No guests found.</p>;
  }

  return (
    <div className="guest-list">
      <h2>Guest List</h2>
      <ul>
        {guests.map((guest) => (
          <li key={guest.id} onClick={() => onSelect(guest.id)}>
            <strong>{guest.name}</strong>
            <span>{guest.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
