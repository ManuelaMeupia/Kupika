import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaBolt, 
  FaUtensils, 
  FaTruck, 
  FaStar, 
  FaQuoteLeft,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaArrowRight,
  FaShoppingBag,
  FaUsers,
  FaClock
} from 'react-icons/fa';
import { GiAfrica, GiWoodenFence, GiBowlOfRice, GiSpices } from 'react-icons/gi';
import './Home.css';

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const meals = [
    {
      id: 1,
      name: 'Ndolé Séché',
      description: 'Plat traditionnel camerounais à base de noix et feuilles de ndolé',
      price: '3 500 FCFA',
      image: '/images/ndole.jpg',
      conservation: '30 jours',
      badge: '⭐ Populaire'
    },
    {
      id: 2,
      name: 'Eru Séché',
      description: 'Feuilles d\'éru avec viande et poisson séché, un délice',
      price: '4 000 FCFA',
      image: '/images/mboungah.jpg',
      conservation: '25 jours',
      badge: '🔥 Best-seller'
    },
    {
      id: 3,
      name: 'Poisson Braisé Séché',
      description: 'Poisson braisé et séché, prêt à réchauffer',
      price: '2 500 FCFA',
      image: '/images/farine.jpg',
      conservation: '45 jours',
      badge: '✨ Nouveauté'
    },
    {
      id: 4,
      name: 'Sauce Gombo Séchée',
      description: 'Sauce gombo traditionnelle, idéale avec du foufou',
      price: '2 800 FCFA',
      image: '/images/viande.jpg',
      conservation: '35 jours',
      badge: '🌿 Bio'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Marie Claire',
      location: 'Douala',
      comment: 'KUPIKA a changé ma vie ! Je peux enfin manger mes plats préférés même pendant les coupures d\'électricité.',
      rating: 5,
      image: '/images/avatar1.jpg'
    },
    {
      id: 2,
      name: 'Jean-Pierre',
      location: 'Yaoundé',
      comment: 'La qualité est exceptionnelle. Les repas sont bien séchés et gardent toutes leurs saveurs.',
      rating: 5,
      image: '/images/avatar2.jpg'
    },
    {
      id: 3,
      name: 'Aïcha',
      location: 'Bafoussam',
      comment: 'Je recommande à tous mes amis. La livraison est rapide et le goût est authentique.',
      rating: 5,
      image: '/images/avatar3.jpg'
    }
  ];

  return (
    <div className="home">
      {/* ============ HERO SECTION AVEC BACKGROUND ============ */}
      <section className="hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-bg-gradient"></div>
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge animate-fadeIn">
              <span className="badge-icon">🌍</span>
              Saveurs Authentiques d'Afrique
            </div>
            
            <h1 className="animate-fadeInUp">
              <span className="highlight">KUPIKA</span>
              <br />
              <span className="hero-subtitle-text">Repas Africains Séchés</span>
            </h1>
            
            <p className="hero-description animate-fadeInUp">
              Des repas authentiques qui se conservent <strong>sans électricité</strong>.<br />
              Prêts à cuisiner en quelques minutes. 
              <span className="hero-highlight"> Goût et praticité réunis !</span>
            </p>
            
            <div className="hero-buttons animate-fadeInUp">
              <Link to="/menu" className="btn btn-primary btn-lg">
                <FaUtensils className="btn-icon" />
                Découvrir le menu
                <FaArrowRight className="btn-arrow" />
              </Link>
              <Link to="/about" className="btn btn-white btn-lg">
                En savoir plus
              </Link>
            </div>
            
            <div className="hero-stats animate-fadeInUp">
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Recettes</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Clients satisfaits</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">45</span>
                <span className="stat-label">Jours de conservation</span>
              </div>
            </div>

            <div className="hero-trust animate-fadeInUp">
              <div className="trust-item">
                <div className="trust-dot"></div>
                <span>Paiement sécurisé</span>
              </div>
              <div className="trust-item">
                <div className="trust-dot"></div>
                <span>Livraison rapide</span>
              </div>
              <div className="trust-item">
                <div className="trust-dot"></div>
                <span>Qualité garantie</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper animate-float">
            <div className="hero-image-container">
              <img 
                src="/images/logo2.png" 
                alt="Repas africains KUPIKA" 
                className="hero-image"
              />
              <div className="hero-image-badge">
                <span className="badge-text">-20%</span>
                <span className="badge-sub">Première commande</span>
              </div>
              <div className="hero-floating-card card-1">
                <span className="card-emoji">🍲</span>
                <span className="card-text">Prêt en 5 min</span>
              </div>
              <div className="hero-floating-card card-2">
                <span className="card-emoji">🌿</span>
                <span className="card-text">100% Naturel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LE RESTE DE LA PAGE (inchangé) ============ */}
      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">Pourquoi KUPIKA</span>
            <h2 className="section-title">L'Innovation au Service de la Cuisine Africaine</h2>
            <p className="section-subtitle">
              Découvrez comment nous révolutionnons la conservation des repas traditionnels
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card animate-on-scroll">
              <div className="feature-icon-wrapper">
                <FaLeaf className="feature-icon" />
              </div>
              <h3>Séchage Naturel</h3>
              <p>Nos repas sont séchés naturellement pour préserver toutes les saveurs et nutriments.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-icon-wrapper">
                <FaBolt className="feature-icon" />
              </div>
              <h3>Sans Électricité</h3>
              <p>Conservez vos repas jusqu'à 45 jours sans réfrigération, idéal pour les zones instables.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-icon-wrapper">
                <FaUtensils className="feature-icon" />
              </div>
              <h3>Prêts à Cuisiner</h3>
              <p>Instructions simples et rapides pour un repas délicieux en quelques minutes.</p>
            </div>
            <div className="feature-card animate-on-scroll">
              <div className="feature-icon-wrapper">
                <FaTruck className="feature-icon" />
              </div>
              <h3>Livraison Rapide</h3>
              <p>Suivez votre livreur en temps réel grâce à notre système de géolocalisation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meals Section */}
      <section className="meals-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">Notre Menu</span>
            <h2 className="section-title">Nos Box de Repas Séchés</h2>
            <p className="section-subtitle">
              Des plats authentiques, prêts à être réhydratés et dégustés
            </p>
          </div>
          <div className="meals-grid">
            {meals.map((meal, index) => (
              <div 
                key={meal.id} 
                className="meal-card animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="meal-image-wrapper">
                  <img src={meal.image} alt={meal.name} className="meal-image" />
                  <div className="meal-badge">
                    <FaLeaf className="badge-icon" />
                    {meal.conservation}
                  </div>
                  {meal.badge && (
                    <div className="meal-badge-top">{meal.badge}</div>
                  )}
                </div>
                <div className="meal-content">
                  <h3>{meal.name}</h3>
                  <p>{meal.description}</p>
                  <div className="meal-footer">
                    <span className="meal-price">{meal.price}</span>
                    <button className="btn btn-primary btn-sm">
                      Ajouter au panier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center animate-on-scroll">
            <Link to="/menu" className="btn btn-outline btn-lg">
              Voir tout le menu
              <FaArrowRight className="btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STATISTIQUES RAPIDES ============ */}
<section className="stats-banner">
  <div className="container">
    <div className="stats-banner-grid">
      <div className="stats-banner-item">
        <FaShoppingBag className="stats-banner-icon" />
        <div>
          <h3>50+</h3>
          <p>Recettes disponibles</p>
        </div>
      </div>
      <div className="stats-banner-item">
        <FaUsers className="stats-banner-icon" />
        <div>
          <h3>1000+</h3>
          <p>Clients satisfaits</p>
        </div>
      </div>
      <div className="stats-banner-item">
        <FaClock className="stats-banner-icon" />
        <div>
          <h3>45</h3>
          <p>Jours de conservation</p>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Testimonials Section - inchangée */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">Témoignages</span>
            <h2 className="section-title">Ce que disent nos clients</h2>
            <p className="section-subtitle">
              Ils ont adopté KUPIKA et ne peuvent plus s'en passer
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="testimonial-card animate-on-scroll"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <FaQuoteLeft className="quote-icon" />
                <p className="testimonial-text">{testimonial.comment}</p>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="star-icon" />
                  ))}
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - inchangée */}
      <section className="cta-section">
        <div className="cta-overlay"></div>
        <div className="container">
          <div className="cta-content animate-on-scroll">
            <div className="cta-icon-wrapper">
              <GiAfrica className="cta-icon" />
            </div>
            <h2>Prêt à découvrir KUPIKA ?</h2>
            <p>
              Commandez dès maintenant et recevez vos box de repas séchés.
              <br />
              Livraison rapide sur tout le Cameroun.
            </p>
            <div className="cta-buttons">
              <a 
                href="https://wa.me/2376XXXXXXXX" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-white btn-lg"
              >
                <FaWhatsapp className="btn-icon" />
                Commander sur WhatsApp
              </a>
              <Link to="/menu" className="btn btn-outline btn-lg">
                Voir le menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - inchangée */}
      <section className="contact">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">Contact</span>
            <h2 className="section-title">Entrez en Contact</h2>
            <p className="section-subtitle">
              Une question ? Une commande spéciale ? N'hésitez pas à nous contacter
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-info animate-on-scroll">
              <h3>Informations de contact</h3>
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <FaWhatsapp className="contact-icon" />
                </div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+237 6 XX XX XX XX</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <FaPhone className="contact-icon" />
                </div>
                <div>
                  <h4>Téléphone</h4>
                  <p>+237 6 XX XX XX XX</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <FaEnvelope className="contact-icon" />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>contact@kupika.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <FaMapMarkerAlt className="contact-icon" />
                </div>
                <div>
                  <h4>Adresse</h4>
                  <p>Douala, Cameroun</p>
                </div>
              </div>
              <div className="social-media">
                <a href="#" className="social-link" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="#" className="social-link" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
            <div className="contact-form animate-on-scroll">
              <form>
                <div className="form-group">
                  <label htmlFor="name">Nom complet</label>
                  <input type="text" id="name" placeholder="Votre nom" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="votre@email.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Sujet</label>
                  <input type="text" id="subject" placeholder="Sujet de votre message" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="Votre message..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;