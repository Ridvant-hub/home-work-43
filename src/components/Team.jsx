function Team() {
  const teamMembers = [
    { name: "Мурчик", role: "Головний мурчальник", emoji: "🐱", description: "Спеціалізується на мурчанні та ласках" },
    { name: "Барсик", role: "Експерт з іграшок", emoji: "😸", description: "Має найбільшу колекцію м'ячиків" },
    { name: "Рижик", role: "Майстер сну", emoji: "😴", description: "Встановив рекорд з найдовшого сну" },
    { name: "Сніжинка", role: "Красуня року", emoji: "🐾", description: "Найбільш фотогенічний котик" },
  ];

  return (
    <div className="hero-section" style={{ marginTop: "30px" }}>
      <h2 style={{ 
        fontSize: "32px", 
        color: "#fff", 
        marginBottom: "30px",
        textShadow: "0 4px 10px rgba(0,0,0,0.3)"
      }}>
        Наша команда
      </h2>
      <div className="features-grid">
        {teamMembers.map((member, index) => (
          <div key={index} className="feature-card">
            <div style={{ fontSize: "64px", marginBottom: "15px", animation: "bounce 2s infinite", animationDelay: `${index * 0.2}s` }}>
              {member.emoji}
            </div>
            <h3>{member.name}</h3>
            <p style={{ fontWeight: '600', marginBottom: '10px' }}>{member.role}</p>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;

