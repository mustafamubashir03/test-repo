import { useState } from 'react'
import './App.css'

// Coffee menu data
const coffeeMenu = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Rich and bold shot of coffee',
    price: '$3.50',
    category: 'espresso',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and foam',
    price: '$4.50',
    category: 'cappuccino',
  },
  {
    id: 3,
    name: 'Latte',
    description: 'Espresso with steamed milk and a thin layer of foam',
    price: '$4.75',
    category: 'latte',
  },
  {
    id: 4,
    name: 'Americano',
    description: 'Espresso diluted with hot water',
    price: '$4.25',
    category: 'americano',
  },
  {
    id: 5,
    name: 'Cold Brew',
    description: 'Smooth cold-brewed coffee served chilled',
    price: '$5.00',
    category: 'cold-brew',
  },
  {
    id: 6,
    name: 'Flat White',
    description: 'Double espresso with micro-foam milk',
    price: '$5.25',
    category: 'flat-white',
  },
  {
    id: 7,
    name: 'Mocha',
    description: 'Espresso, steamed milk, and chocolate syrup',
    price: '$5.50',
    category: 'mocha',
  },
  {
    id: 8,
    name: 'Affogato',
    description: 'Espresso poured over vanilla ice cream',
    price: '$6.00',
    category: 'affogato',
  },
]

const pastryMenu = [
  {
    id: 9,
    name: 'Croissant',
    description: 'Butter flaky croissant',
    price: '$3.75',
    category: 'pastry',
  },
  {
    id: 10,
    name: 'Blueberry Muffin',
    description: 'Fresh blueberry muffin',
    price: '$4.25',
    category: 'pastry',
  },
  {
    id: 11,
    name: 'Chocolate Chip Cookie',
    description: 'Classic warm cookie',
    price: '$3.50',
    category: 'pastry',
  },
  {
    id: 12,
    name: 'Danish',
    description: 'Assorted Danish pastry',
    price: '$4.75',
    category: 'pastry',
  },
]

const foodMenu = [
  {
    id: 13,
    name: 'Avocado Toast',
    description: 'Fresh avocado on sourdough bread',
    price: '$8.50',
    category: 'food',
  },
  {
    id: 14,
    name: 'Sandwich',
    description: 'Daily choice sandwich',
    price: '$12.00',
    category: 'food',
  },
  {
    id: 15,
    name: 'Salad',
    description: 'Chef\'s fresh garden salad',
    price: '$10.50',
    category: 'food',
  },
]

// Sample reviews
const reviews = [
  {
    id: 1,
    name: 'Sarah J.',
    rating: 5,
    text: 'Best coffee in town! The latte is perfect every time.',
  },
  {
    id: 2,
    name: 'Mike T.',
    rating: 4,
    text: 'Great atmosphere and friendly staff. The cappuccino is delicious.',
  },
  {
    id: 3,
    name: 'Emily R.',
    rating: 5,
    text: 'Cozy place with great pastries. Will definitely come back!',
  },
]

function App() {
  const [count, setCount] = useState(0)
  const [view, setView] = useState('home')
  const [cart, setCart] = useState([])

  // Navigate to different views
  const navigate = (page) => setView(page)

  // Add item to cart
  const addToCart = (item) => {
    setCart([...cart, item])
  }

  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="nav-logo">Brew Crew</div>
        <ul className="nav-links">
          <li onClick={() => navigate('home')}>Home</li>
          <li onClick={() => navigate('menu')}>Menu</li>
          <li onClick={() => navigate('about')}>About</li>
          <li onClick={() => navigate('contact')}>Contact</li>
        </ul>
        <div className="nav-actions">
          <button onClick={() => setCount((count) => count + 1)} className="cart-btn">
            Cart {count}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="content">
        {view === 'home' && <HomeSection />}
        {view === 'menu' && <MenuSection />}
        {view === 'about' && <AboutSection />}
        {view === 'contact' && <ContactSection />}
      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 Brew Crew Coffee Co. All rights reserved.</p>
      </footer>

      {/* Cart Modal */}
      {count > 0 && (
        <div className="cart-modal">
          <h3>Your Cart</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - {item.price}
                <button
                  type="button"
                  onClick={() => {
                    const newCart = cart.filter((c) => c.id !== item.id)
                    setCart(newCart)
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>Total items: {cart.length}</p>
          <button onClick={() => setCount(0)} className="close-cart">Close</button>
        </div>
      )}
    </>
  )
}

function HomeSection() {
  return (
    <><section className="hero-section">
<div className="hero-content">
<h1 style={{
  color:'black',
  "marginBottom":"50px"
}}>Brew Crew Coffee</h1>
<p className="tagline">Your neighborhood coffee house since 2026</p>
<div className="hero-buttons">
<button style={{
  backgroundColor:"red"
}} className="btn-primary">View Menu</button>
<button className="btn-secondary">Find Us</button>
</div>
</div>
<div className="hero-img">
{/* Would use an actual image, using placeholder for now */}
<div
className="placeholder-img"
style={{
background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
height: '300px',
borderRadius: '8px',
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
color: 'white',
fontSize: '24px',
}}
>
☕
</div>
</div>
</section><section className="highlights">
<div className="highlight">
<h3>🌟 Fresh Daily</h3>
<p>All our pastries baked fresh every morning</p>
</div>
<div className="highlight">
<h3>☕ Quality Beans</h3>
<p>We source the finest beans from around the world</p>
</div>
<div className="highlight">
<h3>🤝 Friendly Service</h3>
<p>Our baristas are always ready to help</p>
</div>
</section></>
  )
}

function MenuSection() {
  return (
    <section className="menu-section">
      <div className="menu-tabs">
        <button className="tab-active" onClick={() => filterCategory('all')}>All</button>
        <button onClick={() => filterCategory('espresso')}>Espresso</button>
        <button onClick={() => filterCategory('cappuccino')}>Cappuccino</button>
        <button onClick={() => filterCategory('latte')}>Latte</button>
        <button onClick={() => filterCategory('cold-brew')}>Cold Brew</button>
        <button onClick={() => filterCategory('mocha')}>Mocha</button>
      </div>

      <div className="menu-grid">
        <div className="menu-category" id="all">
          {coffeeMenu.map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
          {pastryMenu.map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
          {foodMenu.map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="menu-category" id="espresso">
          {coffeeMenu.filter((item) => item.category === 'espresso').map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="menu-category" id="cappuccino">
          {coffeeMenu.filter((item) => item.category === 'cappuccino').map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="menu-category" id="latte">
          {coffeeMenu.filter((item) => item.category === 'latte').map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="menu-category" id="cold-brew">
          {coffeeMenu.filter((item) => item.category === 'cold-brew').map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="menu-category" id="mocha">
          {coffeeMenu.filter((item) => item.category === 'mocha').map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>
              <button onClick={() => addToCart(item)} className="btn-add">
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-content">
        <h2>About Brew Crew</h2>
        <p>
          At Brew Crew Coffee, we believe that great coffee starts with great beans.
          We carefully source our beans from sustainable farms around the world and
          roast them in small batches to bring out their unique flavors. Our skilled
          baristas are trained to pull the perfect shot and craft every drink with
          precision and care.
        </p>
        <div className="about-stats">
          <div>
            <h3>150+</h3>
            <p>Regular Customers</p>
          </div>
          <div>
            <h3>5</h3>
            <m>Years</m>
            <p>in Business</p>
          </div>
          <div>
            <h3>3</h3>
            <p>Roast Profiles</p>
          </div>
        </div>
      </div>
      <div className="about-img">
        <div
          className="placeholder-img"
          style={{
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            height: '300px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#d97706',
            fontSize: '24px',
          }}
        >
          🏠
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-content">
        <h2>Visit Us</h2>
        <div className="contact-info">
          <div className="info-item">
            <h3>📍 Address</h3>
            <p>123 Coffee Street</p>
            <p>Hometown, CA 12345</p>
          </div>
          <div className="info-item">
            <h3>🕐 Hours</h3>
            <p>Monday - Friday: 6:30 AM - 8:00 PM</p>
            <p>Saturday - Sunday: 7:00 AM - 9:00 PM</p>
          </div>
          <div className="info-item">
            <h3>☎️ Phone</h3>
            <p>(555) 123-4567</p>
          </div>
          <div className="info-item">
            <h3>✉️ Email</h3>
            <p>info@brewcrew.coffee</p>
          </div>
        </div>
        <div className="contact-map">
          <div
            className="placeholder-img"
            style={{
              background: '#e5e7eb',
              height: '250px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              fontSize: '18px',
            }}
          >
            Map placeholder
          </div>
        </div>
      </div>
    </section>
  )
}

export default App