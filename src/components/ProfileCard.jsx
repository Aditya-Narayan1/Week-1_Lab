export default function ProfileCard({ name, role }) {
  return (
    <div className="card">
      <h2> Profile Card</h2>
      <p>
        <b>Name:</b> {name}
      </p>
      <p>
        <b>Role:</b> {role}
      </p>
    </div>
  );
}
