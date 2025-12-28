import { useNavigate } from "react-router";
import { useState } from "react";

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Мяу! 🐱 Дякуємо за ваше повідомлення! Ми зв\'яжемося з вами найближчим часом. Ваш котик буде радий! 🐾');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Напишіть нам про котиків! 🐱📧</h1>
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Ваше ім'я (або ім'я вашого котика) 🐱"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Ваш email 📧"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Розкажіть нам про вашого котика або просто напишіть привітання! 🐾"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit" className="submit-btn">
          Відправити повідомлення
        </button>
      </form>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
}

export default Contact;
