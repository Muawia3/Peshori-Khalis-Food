import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('breakfast')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const heroSlides = [
    {
      title: "Peshori Khalis Foods",
      subtitle: "Authentic Desi Flavors Since 1950",
      tagline: "Three Generations of Excellence"
    },
    {
      title: "Pure Desi Ghee Products",
      subtitle: "No Compromise on Quality",
      tagline: "Traditional Recipes, Modern Hygiene"
    },
    {
      title: "Halwa Puri Special",
      subtitle: "Famous Throughout Peshawar",
      tagline: "Experience the Original Taste"
    }
  ]

  const products = [
    // Breakfast Items
    {
      id: 1,
      title: "Halwa Puri",
      description: "Famous breakfast delicacy made with traditional recipes passed down through generations. Pure desi ghee and authentic flavors.",
      icon: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop&q=80",
      price: "250 PKR",
      category: "breakfast",
      rating: 4.9,
      ingredients: "Wheat flour, Pure Desi Ghee, Sugar, Semolina, Cardamom",
      preparationTime: "30 minutes",
      servings: "2-3 people",
      spiceLevel: "Mild"
    },
    {
      id: 2,
      title: "Nihari",
      description: "Slow-cooked beef stew with aromatic spices. A Peshawar morning specialty served with naan.",
      icon: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80",
      price: "350 PKR",
      category: "breakfast",
      rating: 4.8,
      ingredients: "Beef, Wheat flour, Ginger, Garlic, Special spices",
      preparationTime: "6-8 hours",
      servings: "2 people",
      spiceLevel: "Medium"
    },
    {
      id: 3,
      title: "Paye",
      description: "Traditional trotters soup cooked overnight. Rich in flavor and nutrients.",
      icon: "https://images.unsplash.com/photo-1645177628172-a94c30a5117f?w=400&h=300&fit=crop&q=80",
      price: "400 PKR",
      category: "breakfast",
      rating: 4.7,
      ingredients: "Goat trotters, Ginger, Garlic, Mixed spices",
      preparationTime: "8-10 hours",
      servings: "2 people",
      spiceLevel: "Medium"
    },
    {
      id: 4,
      title: "Channay & Naan",
      description: "Spicy chickpeas curry served with fresh tandoori naan. Perfect breakfast combo.",
      icon: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop&q=80",
      price: "180 PKR",
      category: "breakfast",
      rating: 4.6,
      ingredients: "Chickpeas, Tomatoes, Onions, Traditional spices",
      preparationTime: "45 minutes",
      servings: "1-2 people",
      spiceLevel: "Medium-Hot"
    },
    {
      id: 5,
      title: "Paratha with Omelet",
      description: "Flaky layered paratha with spicy omelet. Classic Peshawari breakfast.",
      icon: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80",
      price: "200 PKR",
      category: "breakfast",
      rating: 4.5,
      ingredients: "Wheat flour, Eggs, Pure Ghee, Green chilies",
      preparationTime: "20 minutes",
      servings: "1 person",
      spiceLevel: "Medium"
    },
    {
      id: 6,
      title: "Doodh Patti Chai",
      description: "Strong milky tea brewed traditionally. Perfect companion for breakfast.",
      icon: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop&q=80",
      price: "80 PKR",
      category: "breakfast",
      rating: 4.9,
      ingredients: "Black tea, Fresh milk, Sugar",
      preparationTime: "10 minutes",
      servings: "1 cup",
      spiceLevel: "None"
    },

    // Sweets
    {
      id: 7,
      title: "Gulab Jamun",
      description: "Soft milk-based dumplings soaked in rose-flavored sugar syrup. A celebration favorite.",
      icon: "https://images.unsplash.com/photo-1589047160840-277a91e0d20c?w=400&h=300&fit=crop&q=80",
      price: "500/kg",
      category: "sweets",
      rating: 4.8,
      ingredients: "Milk powder, Khoya, Sugar, Rose water, Cardamom",
      preparationTime: "2 hours",
      servings: "15-20 pieces per kg",
      spiceLevel: "None"
    },
    {
      id: 8,
      title: "Barfi",
      description: "Traditional milk fudge with pistachios and almonds. Made with pure desi ghee.",
      icon: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80",
      price: "600/kg",
      category: "sweets",
      rating: 4.9,
      ingredients: "Khoya, Sugar, Pistachios, Almonds, Desi Ghee",
      preparationTime: "3 hours",
      servings: "20-25 pieces per kg",
      spiceLevel: "None"
    },
    {
      id: 9,
      title: "Jalebi",
      description: "Crispy, syrupy spirals. Best enjoyed fresh and hot. Made daily.",
      icon: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop&q=80",
      price: "450/kg",
      category: "sweets",
      rating: 4.7,
      ingredients: "Flour, Sugar, Saffron, Rose water",
      preparationTime: "1.5 hours",
      servings: "25-30 pieces per kg",
      spiceLevel: "None"
    },
    {
      id: 10,
      title: "Laddu",
      description: "Round sweetmeat made with gram flour and desi ghee. Energy-packed treat.",
      icon: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=300&fit=crop&q=80",
      price: "550/kg",
      category: "sweets",
      rating: 4.6,
      ingredients: "Gram flour, Sugar, Desi Ghee, Dry fruits",
      preparationTime: "2 hours",
      servings: "18-20 pieces per kg",
      spiceLevel: "None"
    },
    {
      id: 11,
      title: "Sohan Halwa",
      description: "Dense, chewy sweet from Multan. Signature specialty of our shop.",
      icon: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop&q=80",
      price: "800/kg",
      category: "sweets",
      rating: 5.0,
      ingredients: "Corn flour, Sugar, Desi Ghee, Almonds, Pistachios",
      preparationTime: "4 hours",
      servings: "30-35 pieces per kg",
      spiceLevel: "None"
    },
    {
      id: 12,
      title: "Kheer with Dry Fruits",
      description: "Premium rice pudding loaded with cashews, almonds, and pistachios.",
      icon: "https://images.unsplash.com/photo-1603046891726-36bfd957f55a?w=400&h=300&fit=crop&q=80",
      price: "700/kg",
      category: "sweets",
      rating: 4.8,
      ingredients: "Rice, Milk, Sugar, Mixed dry fruits, Cardamom",
      preparationTime: "2.5 hours",
      servings: "6-8 people per kg",
      spiceLevel: "None"
    },

    // Desserts
    {
      id: 13,
      title: "Kheer",
      description: "Creamy rice pudding cooked to perfection with pure milk. Available fresh every evening.",
      icon: "https://images.unsplash.com/photo-1603046891726-36bfd957f55a?w=400&h=300&fit=crop&q=80",
      price: "150 PKR",
      category: "desserts",
      rating: 4.7,
      ingredients: "Rice, Milk, Sugar, Cardamom",
      preparationTime: "1.5 hours",
      servings: "2 people",
      spiceLevel: "None"
    },
    {
      id: 14,
      title: "Rasmalai",
      description: "Soft cheese patties soaked in sweet, creamy milk. A favorite evening treat for all ages.",
      icon: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop&q=80",
      price: "180 PKR",
      category: "desserts",
      rating: 4.9,
      ingredients: "Cottage cheese, Milk, Sugar, Saffron, Cardamom",
      preparationTime: "2 hours",
      servings: "2 pieces",
      spiceLevel: "None"
    },
    {
      id: 15,
      title: "Shahi Tukray",
      description: "Bread pudding with rabri and dry fruits. Royal Mughlai dessert.",
      icon: "https://images.unsplash.com/photo-1595777216729-f3395f3c2e49?w=400&h=300&fit=crop&q=80",
      price: "200 PKR",
      category: "desserts",
      rating: 4.8,
      ingredients: "Bread, Milk, Sugar, Nuts, Saffron",
      preparationTime: "1 hour",
      servings: "2 people",
      spiceLevel: "None"
    },
    {
      id: 16,
      title: "Firni",
      description: "Ground rice pudding with rose water. Served chilled in earthen pots.",
      icon: "https://images.unsplash.com/photo-1603046891726-36bfd957f55a?w=400&h=300&fit=crop&q=80",
      price: "120 PKR",
      category: "desserts",
      rating: 4.6,
      ingredients: "Ground rice, Milk, Sugar, Rose water, Pistachios",
      preparationTime: "1.5 hours",
      servings: "2 people",
      spiceLevel: "None"
    },
    {
      id: 17,
      title: "Zarda",
      description: "Sweet yellow rice with dry fruits and saffron. Traditional celebration dish.",
      icon: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop&q=80",
      price: "250 PKR",
      category: "desserts",
      rating: 4.7,
      ingredients: "Basmati rice, Sugar, Food color, Dry fruits, Cardamom",
      preparationTime: "45 minutes",
      servings: "3-4 people",
      spiceLevel: "None"
    },
    {
      id: 18,
      title: "Phirni with Rabri",
      description: "Premium version of firni layered with thick rabri and nuts.",
      icon: "https://images.unsplash.com/photo-1603046891726-36bfd957f55a?w=400&h=300&fit=crop&q=80",
      price: "220 PKR",
      category: "desserts",
      rating: 4.9,
      ingredients: "Ground rice, Condensed milk, Sugar, Mixed nuts",
      preparationTime: "2 hours",
      servings: "2 people",
      spiceLevel: "None"
    },

    // Seasonal
    {
      id: 19,
      title: "Gajar Halwa",
      description: "Winter special made with fresh carrots, pure milk and premium desi ghee. A seasonal delight you can't miss.",
      icon: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop&q=80",
      price: "600/kg",
      category: "seasonal",
      rating: 5.0,
      ingredients: "Fresh carrots, Milk, Sugar, Desi Ghee, Dry fruits",
      preparationTime: "3 hours",
      servings: "6-8 people per kg",
      spiceLevel: "None"
    },
    {
      id: 20,
      title: "Kulfi Falooda",
      description: "Summer special - Traditional kulfi with rose syrup and falooda. Refreshing and delicious.",
      icon: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400&h=300&fit=crop&q=80",
      price: "200 PKR",
      category: "seasonal",
      rating: 4.8,
      ingredients: "Condensed milk, Khoya, Falooda, Rose syrup, Basil seeds",
      preparationTime: "4 hours + freezing",
      servings: "1 person",
      spiceLevel: "None"
    },
    {
      id: 21,
      title: "Gajrela (Special)",
      description: "Premium carrot halwa with extra khoya and dry fruits. Winter delicacy.",
      icon: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop&q=80",
      price: "750/kg",
      category: "seasonal",
      rating: 5.0,
      ingredients: "Carrots, Khoya, Desi Ghee, Assorted nuts, Sugar",
      preparationTime: "4 hours",
      servings: "6-8 people per kg",
      spiceLevel: "None"
    },
    {
      id: 22,
      title: "Doodh Sev",
      description: "Cold milk with vermicelli and ice cream. Perfect summer cooler.",
      icon: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400&h=300&fit=crop&q=80",
      price: "180 PKR",
      category: "seasonal",
      rating: 4.7,
      ingredients: "Milk, Vermicelli, Sugar, Ice cream, Rose syrup",
      preparationTime: "30 minutes",
      servings: "1 person",
      spiceLevel: "None"
    },
    {
      id: 23,
      title: "Matka Kulfi",
      description: "Traditional earthen pot kulfi. Authentic taste of Peshawar summers.",
      icon: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400&h=300&fit=crop&q=80",
      price: "150 PKR",
      category: "seasonal",
      rating: 4.8,
      ingredients: "Condensed milk, Khoya, Cardamom, Pistachios",
      preparationTime: "6 hours + freezing",
      servings: "1 person",
      spiceLevel: "None"
    },
    {
      id: 24,
      title: "Falooda Shake",
      description: "Thick milkshake with falooda, ice cream and dry fruits. Summer favorite.",
      icon: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400&h=300&fit=crop&q=80",
      price: "250 PKR",
      category: "seasonal",
      rating: 4.9,
      ingredients: "Milk, Falooda, Ice cream, Rose syrup, Basil seeds",
      preparationTime: "15 minutes",
      servings: "1 person",
      spiceLevel: "None"
    },

    // Main Course
    {
      id: 25,
      title: "Mutton Karahi",
      description: "Tender mutton cooked in tomato gravy with fresh herbs. Peshawar's signature dish.",
      icon: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop&q=80",
      price: "1200/kg",
      category: "maincourse",
      rating: 4.9,
      ingredients: "Mutton, Tomatoes, Green chilies, Ginger, Coriander",
      preparationTime: "1.5 hours",
      servings: "4-5 people per kg",
      spiceLevel: "Medium-Hot"
    },
    {
      id: 26,
      title: "Chapli Kabab",
      description: "Famous Peshawari minced meat patties with unique spices. Must-try specialty.",
      icon: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop&q=80",
      price: "100 per piece",
      category: "maincourse",
      rating: 5.0,
      ingredients: "Minced beef, Tomatoes, Onions, Pomegranate seeds, Spices",
      preparationTime: "30 minutes",
      servings: "1 piece per person",
      spiceLevel: "Medium"
    },
    {
      id: 27,
      title: "Chicken Karahi",
      description: "Juicy chicken pieces in rich tomato curry. Family favorite.",
      icon: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop&q=80",
      price: "900/kg",
      category: "maincourse",
      rating: 4.8,
      ingredients: "Chicken, Tomatoes, Ginger, Green chilies, Fresh coriander",
      preparationTime: "45 minutes",
      servings: "4-5 people per kg",
      spiceLevel: "Medium"
    },
    {
      id: 28,
      title: "Pulao",
      description: "Fragrant basmati rice with meat and aromatic spices. Traditional recipe.",
      icon: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=400&h=300&fit=crop&q=80",
      price: "350 PKR",
      category: "maincourse",
      rating: 4.7,
      ingredients: "Basmati rice, Mutton, Yogurt, Whole spices",
      preparationTime: "1.5 hours",
      servings: "2-3 people",
      spiceLevel: "Mild"
    },
    {
      id: 29,
      title: "Seekh Kabab",
      description: "Grilled minced meat skewers with traditional spices. Tandoori specialty.",
      icon: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop&q=80",
      price: "600 for 6 pieces",
      category: "maincourse",
      rating: 4.8,
      ingredients: "Minced meat, Onions, Green chilies, Spices",
      preparationTime: "1 hour",
      servings: "2-3 people",
      spiceLevel: "Medium"
    },
    {
      id: 30,
      title: "Daal Makhani",
      description: "Creamy black lentils slow-cooked overnight. Rich and flavorful.",
      icon: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80",
      price: "400 PKR",
      category: "maincourse",
      rating: 4.6,
      ingredients: "Black lentils, Butter, Cream, Tomatoes, Spices",
      preparationTime: "6-8 hours",
      servings: "3-4 people",
      spiceLevel: "Mild"
    }
  ]

  const features = [
    {
      icon: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=200&h=200&fit=crop",
      title: "Premium Quality",
      description: "Only the finest ingredients, sourced fresh daily"
    },
    {
      icon: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200&h=200&fit=crop",
      title: "100% Hygienic",
      description: "Certified kitchen with strict quality controls"
    },
    {
      icon: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200&h=200&fit=crop",
      title: "Expert Chefs",
      description: "Three generations of culinary expertise"
    },
    {
      icon: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=200&h=200&fit=crop",
      title: "Pure Desi Ghee",
      description: "Authentic khalis desi ghee in all products"
    }
  ]

  const testimonials = [
    {
      name: "Ahmed Khan",
      location: "Peshawar",
      text: "Best Halwa Puri in the city! I've been coming here for 15 years and the quality never disappoints.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      name: "Fatima Ali",
      location: "Islamabad",
      text: "Their sweets are amazing! We order from them for all our family celebrations. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
    },
    {
      name: "Imran Shah",
      location: "Peshawar",
      text: "The Gajar Halwa is out of this world! You can taste the quality in every bite. Worth every penny.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    }
  ]

  const stats = [
    { number: "70+", label: "Years of Excellence" },
    { number: "50K+", label: "Happy Customers" },
    { number: "100+", label: "Products" },
    { number: "2", label: "Branches" }
  ]

  const menuCategories = [
    { id: 'breakfast', name: 'Breakfast' },
    { id: 'sweets', name: 'Sweets' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'seasonal', name: 'Seasonal' },
    { id: 'maincourse', name: 'Main Course' }
  ]

  const filteredProducts = products.filter(p => p.category === selectedCategory)

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      const elementPosition = element.offsetTop - offset
      window.scrollTo({ top: elementPosition, behavior: 'smooth' })
    }
  }

  const handleOrderNow = () => {
    window.open('https://wa.me/923001234567?text=Hello, I want to order from Peshori Khalis Foods', '_blank')
  }

  const handleCallNow = () => {
    window.location.href = 'tel:+92912566475'
  }

  const openProductModal = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedProduct(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-brand">
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=100&h=100&fit=crop" alt="Restaurant" className="brand-icon" />
            <div>
              <h2>Peshori Khalis Foods</h2>
              <p className="brand-tagline">Since 1950</p>
            </div>
          </div>
          <ul className="nav-links">
            <li><a href="#home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</a></li>
            <li><a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}>Menu</a></li>
            <li><a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features') }}>Features</a></li>
            <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials') }}>Reviews</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
          </ul>
          <button className="order-now-btn" onClick={handleOrderNow}>Order Now</button>
        </div>
      </nav>

      {/* Hero Section with Slider */}
      <section className="hero" id="home">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <div 
              key={index} 
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className="hero-overlay"></div>
              <div className="hero-content">
                <span className="hero-badge">✨ Premium Quality ✨</span>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <p className="hero-tagline">{slide.tagline}</p>
                <div className="hero-buttons">
                  <button className="cta-button primary" onClick={() => scrollToSection('menu')}>Explore Menu</button>
                  <button className="cta-button secondary" onClick={handleCallNow}>Call Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="slider-dots">
          {heroSlides.map((_, index) => (
            <span 
              key={index} 
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose Us</span>
            <h2 className="section-title">What Makes Us Special</h2>
            <p className="section-subtitle">Experience the difference of authentic quality and tradition</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-wrapper">
                  <img src={feature.icon} alt={feature.title} className="feature-icon" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section" id="menu">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Menu</span>
            <h2 className="section-title">Delicious Products</h2>
            <p className="section-subtitle">Explore our handcrafted delicacies made with pure desi ghee</p>
          </div>

          <div className="menu-categories">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
          
          <div className="menu-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="menu-card" onClick={() => openProductModal(product)} style={{cursor: 'pointer'}}>
                <div className="menu-card-header">
                  <img src={product.icon} alt={product.title} className="product-icon-large" />
                  <div className="product-badge">
                    <span>⭐ {product.rating}</span>
                  </div>
                </div>
                <div className="menu-card-body">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <div className="menu-card-footer">
                    <span className="price">{product.price}</span>
                    <button className="add-btn" onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/923001234567?text=I want to order ${product.title} - ${product.price}`, '_blank') }}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {showModal && selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedProduct.icon} alt={selectedProduct.title} />
                <div className="modal-rating">
                  <span>⭐ {selectedProduct.rating}</span>
                </div>
              </div>
              <div className="modal-info">
                <h2>{selectedProduct.title}</h2>
                <p className="modal-price">{selectedProduct.price}</p>
                <p className="modal-description">{selectedProduct.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <strong>🥘 Ingredients:</strong>
                    <p>{selectedProduct.ingredients}</p>
                  </div>
                  <div className="detail-item">
                    <strong>⏱️ Preparation Time:</strong>
                    <p>{selectedProduct.preparationTime}</p>
                  </div>
                  <div className="detail-item">
                    <strong>👥 Servings:</strong>
                    <p>{selectedProduct.servings}</p>
                  </div>
                  <div className="detail-item">
                    <strong>🌶️ Spice Level:</strong>
                    <p>{selectedProduct.spiceLevel}</p>
                  </div>
                </div>

                <div className="modal-actions">
                  <button className="modal-order-btn" onClick={() => window.open(`https://wa.me/923001234567?text=I want to order ${selectedProduct.title} - ${selectedProduct.price}`, '_blank')}>
                    Order via WhatsApp
                  </button>
                  <button className="modal-call-btn" onClick={handleCallNow}>
                    Call to Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Special Offer Section */}
      <section className="special-offer">
        <div className="container">
          <div className="offer-content">
            <div className="offer-text">
              <span className="offer-badge">🎉 Limited Time Offer</span>
              <h2>Order Halwa Puri Breakfast</h2>
              <p>Get 10% off on orders above 1000 PKR! Fresh, hot, and delicious breakfast delivered to your doorstep.</p>
              <button className="offer-btn" onClick={handleOrderNow}>Order Now →</button>
            </div>
            <div className="offer-image">
              <div className="offer-circle">
                <img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=300&fit=crop" alt="Halwa Puri" className="offer-emoji" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Hear from our satisfied customers across Pakistan</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="quote-icon">"</div>
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-image-side">
              <div className="about-image-card">
                <div className="image-placeholder">
                  <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop" alt="Restaurant Food" className="about-main-image" />
                </div>
                <div className="quality-seal">
                  <span>⭐</span>
                  <span>Premium Quality</span>
                </div>
              </div>
            </div>
            <div className="about-text">
              <span className="section-badge">About Us</span>
              <h2>Our Pride is Our Quality</h2>
              <p>
                Your ultimate source for an array of best products, all made with tradition 
                and quality in mind. We are known for our pure and high-class ingredients, 
                the best quality and hygienic environment.
              </p>
              <p>
                Peshori Khalis Foods® provides the best products with a motive that 
                <strong> "No compromise on Quality"</strong>. We look forward to continuing our tradition 
                of providing the best and in spite of our encouraging growth, we remain 
                committed to be small, friendly, fiercely independent and in touch with 
                our blessings.
              </p>
              
              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>Three Generations of Excellence</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>100% Pure Desi Ghee</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>Certified Hygienic Kitchen</span>
                </div>
              </div>

              <button className="learn-more-btn" onClick={() => scrollToSection('contact')}>Learn More About Us →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2>Subscribe to Our Newsletter</h2>
              <p>Get special offers, recipes, and updates delivered to your inbox</p>
            </div>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email address" id="newsletter-email" />
              <button onClick={() => {
                const email = document.getElementById('newsletter-email').value
                if (email) {
                  alert('Thank you for subscribing! You will receive our latest updates.')
                  document.getElementById('newsletter-email').value = ''
                } else {
                  alert('Please enter your email address')
                }
              }}>Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-grid">
            <div className="contact-card">
              <h3>📍 Main Branch</h3>
              <p>Chowk Nasir Khan, near Bazaar Kasaban</p>
              <p>Peshawar, KP, Pakistan</p>
              <p>📧 <a href="mailto:cnk@peshori.com" style={{color: '#10b981'}}>cnk@peshori.com</a></p>
              <p>📞 <a href="tel:+92912566475" style={{color: '#10b981'}}>(091) 2566475</a></p>
            </div>
            
            <div className="contact-card">
              <h3>📍 2nd Branch</h3>
              <p>Hash Nagri Road</p>
              <p>Near Hash Nagri Police Station</p>
              <p>📧 <a href="mailto:hn@peshori.com" style={{color: '#10b981'}}>hn@peshori.com</a></p>
              <p>📞 <a href="tel:+92912218895" style={{color: '#10b981'}}>(091) 2218895</a></p>
            </div>
          </div>

          <div className="delivery-note">
            <p>⚠️ Please note: We do not do direct delivery. Please contact third-party delivery companies in Peshawar.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🍽️ Peshori Khalis Foods</h3>
              <p>Serving authentic desi cuisine since 1950. Three generations of quality and tradition.</p>
              <div className="social-links">
                <a href="https://facebook.com/peshorifoods" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
                <a href="https://instagram.com/peshorifoods" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
                <a href="https://twitter.com/peshorifoods" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>
                <a href="https://youtube.com/peshorifoods" target="_blank" rel="noopener noreferrer" aria-label="YouTube">📹</a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</a></li>
                <li><a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}>Menu</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About Us</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Our Products</h4>
              <ul>
                <li><a href="#menu" onClick={(e) => { e.preventDefault(); setSelectedCategory('breakfast'); scrollToSection('menu') }}>Halwa Puri</a></li>
                <li><a href="#menu" onClick={(e) => { e.preventDefault(); setSelectedCategory('sweets'); scrollToSection('menu') }}>Traditional Sweets</a></li>
                <li><a href="#menu" onClick={(e) => { e.preventDefault(); setSelectedCategory('seasonal'); scrollToSection('menu') }}>Seasonal Items</a></li>
                <li><a href="#menu" onClick={(e) => { e.preventDefault(); setSelectedCategory('desserts'); scrollToSection('menu') }}>Desserts</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul className="contact-info">
                <li>📞 <a href="tel:+92912566475" style={{color: 'inherit'}}>(091) 2566475</a></li>
                <li>📧 <a href="mailto:contact@peshori.com" style={{color: 'inherit'}}>contact@peshori.com</a></li>
                <li>📍 Chowk Nasir Khan, Peshawar</li>
                <li>⏰ Open: 7 AM - 11 PM</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 Peshori Khalis Foods. All rights reserved. | Made with ❤️ in Peshawar</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/923001234567" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
        <svg className="whatsapp-icon" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      {/* Scroll to Top Button */}
      <button 
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
        </svg>
      </button>
    </div>
  )
}

export default App
