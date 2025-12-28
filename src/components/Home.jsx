function Home() {
  return (
    <div className="page home-page">
      <h1 className="page-title">Ласкаво просимо до світу котиків! 🐱</h1>
      <p className="page-text">
        Вітаємо вас у наймилішому веб-додатку про котиків! Тут ви знайдете все про наших пухнастих друзів та їхні пригоди 🐾✨
      </p>
      
      <div className="hero-section">
        <h2 style={{ 
          fontSize: '36px', 
          color: '#fff', 
          marginBottom: '20px',
          textShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}>
          🐈 Відкрийте для себе чарівний світ котиків
        </h2>
        <p style={{ 
          fontSize: '18px', 
          color: 'rgba(255,255,255,0.95)', 
          lineHeight: '1.8',
          textShadow: '0 2px 6px rgba(0,0,0,0.2)'
        }}>
          Цей додаток присвячений нашим улюбленим котикам! Дізнайтеся більше про різні породи, 
          історію наших пухнастих друзів та познайомтеся з командою, яка їх обожнює. 
          Кожна сторінка наповнена любов'ю до котиків та красивими анімаціями! 🎨
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>🐾 М'які лапки</h3>
          <p>Наші котики мають найм'якші лапки у світі, які приносять радість та тепло</p>
        </div>
        <div className="feature-card">
          <h3>😸 Веселі мордочки</h3>
          <p>Кожен котик має унікальну та чарівну мордочку, яка піднімає настрій</p>
        </div>
        <div className="feature-card">
          <h3>💕 Безмежна любов</h3>
          <p>Котики дарують нам безмежну любов та ніжність кожен день</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
