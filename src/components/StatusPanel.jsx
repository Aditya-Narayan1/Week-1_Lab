export default function StatusPanel({ status, onToggleStatus }) {
  return (
    <div className="card">
      <h2> Status Panel</h2>

      <p>
        <b>Status:</b>{" "}
        <span className={status === "Active" ? "active" : "inactive"}>
          {status}
        </span>
      </p>

      <button onClick={onToggleStatus}>Toggle Status</button>
    </div>
  );
}
