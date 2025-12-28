function History() {
  const milestones = [
    { year: "2020", event: "Перший котик прийшов до нас", emoji: "🐱" },
    { year: "2021", event: "З'явився другий пухнастий друг", emoji: "😸" },
    { year: "2022", event: "Створено команду котиків", emoji: "🐾" },
    { year: "2023", event: "Котики стали зірками інтернету", emoji: "⭐" },
    { year: "2024", event: "Відкрито клуб любителів котиків", emoji: "💕" },
  ];

  return (
    <div className="hero-section" style={{ marginTop: "30px" }}>
      <h2 style={{ 
        fontSize: "32px", 
        color: "#fff", 
        marginBottom: "40px",
        textShadow: "0 4px 10px rgba(0,0,0,0.3)"
      }}>
        🐱 Історія наших котиків
      </h2>
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        gap: "25px",
        maxWidth: "700px",
        margin: "0 auto"
      }}>
        {milestones.map((milestone, index) => (
          <div 
            key={index}
            className="feature-card"
            style={{ 
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}
          >
            <div style={{ fontSize: "40px", flexShrink: 0 }}>
              {milestone.emoji}
            </div>
            <div>
              <h3 style={{ 
                fontSize: "24px", 
                color: "#fff", 
                marginBottom: "8px",
                textShadow: "0 2px 8px rgba(0,0,0,0.3)"
              }}>
                {milestone.year}
              </h3>
              <p style={{ 
                color: "rgba(255,255,255,0.9)", 
                fontSize: "18px",
                textShadow: "0 1px 4px rgba(0,0,0,0.2)"
              }}>
                {milestone.event}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;

