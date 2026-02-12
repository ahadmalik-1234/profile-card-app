import ProfileCard from "./components/ProfileCard";

function App() {
  const profiles = [
    {
      id: 1,
      name: "Ahad",
      role: "Frontend Developer",
      description: "Passionate about building React applications."
    },
    {
      id: 2,
      name: "Sara",
      role: "UI/UX Designer",
      description: "Loves creating beautiful user interfaces."
    },
    {
      id: 3,
      name: "Ali",
      role: "Backend Developer",
      description: "Enjoys working with APIs and databases."
    }
  ];

  return (
    <div className="container">
      <h1>Interactive Profile Card System</h1>

      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;
