import { useNavigate } from "react-router";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.errorCode}>404</div>
        
        <div style={styles.emojiContainer}>
          <span style={{...styles.emoji, animationDelay: '0s'}}>🐱</span>
          <span style={{...styles.emoji, animationDelay: '0.3s'}}>😿</span>
          <span style={{...styles.emoji, animationDelay: '0.6s'}}>🐾</span>
        </div>

        <h1 style={styles.title}>Сторінку не знайдено</h1>
        <p style={styles.text}>
          Мяу! Схоже, наш котик заблукав у просторі інтернету. 
          Давайте повернемося на головну сторінку, де на нас чекають інші котики! 🐱✨
        </p>

        <button className="not-found-button" onClick={() => navigate("/")}>
          🐱 Повернутись до котиків
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    textAlign: "center",
    background: "rgba(255, 182, 193, 0.25)",
    backdropFilter: "blur(20px)",
    padding: "60px 40px",
    borderRadius: "30px",
    boxShadow: "0 8px 32px rgba(255, 105, 180, 0.25)",
    border: "2px solid rgba(255, 192, 203, 0.4)",
    maxWidth: "600px",
    animation: "fadeInUp 0.8s ease",
    position: "relative",
    overflow: "hidden",
  },
  errorCode: {
    fontSize: "120px",
    fontWeight: "bold",
    color: "rgba(255, 255, 255, 0.9)",
    textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
    lineHeight: "1",
    marginBottom: "20px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  emojiContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "30px",
  },
  emoji: {
    fontSize: "48px",
    animation: "bounce 2s infinite",
    display: "inline-block",
  },
  title: {
    fontSize: "36px",
    color: "#fff",
    marginBottom: "15px",
    textShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    fontWeight: "600",
  },
  text: {
    fontSize: "18px",
    color: "rgba(255, 255, 255, 0.95)",
    marginBottom: "30px",
    lineHeight: "1.6",
    textShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
  },
};

export default NotFound;
