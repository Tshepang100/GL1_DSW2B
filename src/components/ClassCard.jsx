function ClassCard({ id, className, trainer, slots, onBook }) {
  return (
    <div className="class-card" style={{ border: "1px solid #ccc", padding: "12px", margin: "8px", borderRadius: "8px" }}>
      <h3>{className}</h3>
      <p>Trainer: {trainer}</p>
      <p>Available slots: {slots}</p>

      {slots === 0 ? (
        <p><strong>Fully Booked</strong></p>
      ) : (
        <button onClick={() => onBook(id)}>Book</button>
      )}
    </div>
  );
}

export default ClassCard;
