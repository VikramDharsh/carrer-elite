import React from 'react';
import Chatbot from './Chatbot';

const courses = [
  { id: 1, title: 'Java Full Stack with Spring Boot', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', desc: 'Master enterprise application development with Java and Spring Boot.' },
  { id: 2, title: 'Java with Gen AI', image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80', desc: 'Integrate the power of Generative AI into robust Java applications.', badge: 'HOT' },
  { id: 3, title: 'Python Full Stack / Gen AI', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80', desc: 'Build modern full-stack web apps and AI solutions using Python.' },
  { id: 4, title: '.NET Full Stack / Gen AI', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80', desc: 'Develop scalable applications with C# and the .NET ecosystem infused with AI.' },
  { id: 5, title: 'Cyber Security', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80', desc: 'Learn ethical hacking, penetration testing, and secure modern systems.', badge: 'POPULAR' },
  { id: 6, title: 'React JS', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80', desc: 'Build dynamic, high-performance user interfaces with React.' },
  { id: 7, title: 'Web Development', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80', desc: 'Comprehensive bootcamp covering HTML, CSS, JavaScript, and modern frameworks.' },
  { id: 8, title: 'Data Science', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', desc: 'Analyze complex data, build machine learning models, and derive insights.' },
  { id: 9, title: 'Cloud Computing & DevOps', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80', desc: 'Master AWS, Azure, Docker, and Kubernetes for modern cloud infrastructure.' },
  { id: 10, title: 'Artificial Intelligence & ML', image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=600&q=80', desc: 'Dive deep into algorithms, neural networks, and deep learning models.', badge: 'TRENDING' },
  { id: 11, title: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80', desc: 'Design intuitive and beautiful user experiences using Figma and modern design principles.' },
  { id: 12, title: 'Mobile App Development', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80', desc: 'Build cross-platform mobile applications using Flutter and React Native.' },
  { id: 13, title: 'Blockchain Development', image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80', desc: 'Learn smart contracts, Web3, and decentralized application (dApp) development.' },
  { id: 14, title: 'Data Analytics & Power BI', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', desc: 'Transform raw data into interactive dashboards and actionable business insights.' },
  { id: 15, title: 'Software Testing Automation', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80', desc: 'Ensure software quality with Selenium, Cypress, and continuous testing.' },
  { id: 16, title: 'AWS Data Science', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80', desc: 'Build, train, and deploy machine learning models at scale using AWS SageMaker and cloud tools.', badge: 'NEW' },
];

const features = [
  { title: '100% Placement Assistance', icon: '🎯', desc: 'Dedicated placement cell with tie-ups across top MNCs and tech startups.' },
  { title: 'Industry Expert Trainers', icon: '👨‍🏫', desc: 'Learn directly from professionals working in top tech companies.' },
  { title: 'Real-world Projects', icon: '💻', desc: 'Hands-on experience with live projects, preparing you for real workplace challenges.' },
  { title: 'Flexible Learning Options', icon: '🕒', desc: 'Weekend and weekday batches tailored for both students and working professionals.' },
];

const testimonials = [
  { name: 'Rahul Sharma', role: 'Software Engineer at TCS', review: 'The Java Full Stack course completely transformed my career. The 100% placement assistance is real—I got placed within 2 weeks of course completion!' },
  { name: 'Priya Patel', role: 'Data Analyst at Amazon', review: 'Career Elite Academy provided the hands-on projects I needed. The industry expert trainers were incredibly supportive.' },
  { name: 'Anil Kumar', role: 'Security Consultant at Wipro', review: 'Their Cyber Security program is top-notch. The mock interviews gave me the confidence to crack my dream job.' },
];

function App() {
  return (
    <>


      <header className="header">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/logo.jpg" alt="Career Elite Academy" className="logo-img" />
            <span className="logo text-gradient" style={{fontSize: '1.4rem'}}>Career Elite Academy</span>
          </div>
          <nav className="flex gap-4">
            <a href="#courses" className="btn btn-outline">Explore Courses</a>
            <a href="#contact" className="btn btn-primary">Contact Us</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container flex-col items-center">
            <div className="hero-content">
              <div className="badge">🚀 Your Career Accelerator</div>
              <h1 className="hero-title">
                Transform Your Career with <br/>
                <span className="text-gradient">Industry-Leading Tech Programs</span>
              </h1>
              <p className="hero-subtitle">
                Career Elite Academy bridges the gap between academics and industry. Master Full Stack Development, Generative AI, and Cyber Security with expert-led training and guaranteed placement assistance.
              </p>
              <div className="hero-cta">
                <a href="#courses" className="btn btn-primary" style={{marginRight: '15px'}}>Browse Courses</a>
                <a href="#contact" className="btn btn-outline">Book Free Counseling</a>
              </div>
            </div>
          </div>
        </section>

        {/* Hiring Partners Strip */}
        <section className="hiring-partners glass-panel">
          <div className="container">
            <p className="partners-title">Our Alumni Work At Top Companies</p>
            <div className="partners-logos">
              <span>Google</span>
              <span>Amazon</span>
              <span>Microsoft</span>
              <span>TCS</span>
              <span>Infosys</span>
              <span>Wipro</span>
              <span>Cognizant</span>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="features-section">
          <div className="container">
            <h2 className="section-title text-center">Why Choose Career Elite Academy?</h2>
            <div className="grid features-grid">
              {features.map((feature, idx) => (
                <div key={idx} className="feature-card glass-panel">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-desc">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="courses">
          <div className="container">
            <h2 className="section-title text-center">Our Premium Courses</h2>
            <div className="grid courses-grid">
              {courses.map(course => (
                <div key={course.id} className="glass-panel course-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  {course.badge && <div className="course-badge">{course.badge}</div>}
                  <img src={course.image} alt={course.title} className="course-image" />
                  <div className="course-content" style={{ padding: '24px', flexGrow: 1 }}>
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-desc">{course.desc}</p>
                  </div>
                  <div className="course-highlights" style={{ padding: '0 24px 24px' }}>
                    <span className="course-tag">✓ 1-to-1 Classes</span>
                    <span className="course-tag">✓ Live Recordings</span>
                    <span className="course-tag">✓ Doubt Sessions</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center" style={{ marginTop: '40px' }}>
              <a href="#" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem' }}>📁</span> Access Placement Training Recordings Drive
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="container">
            <h2 className="section-title text-center">Student Success Stories</h2>
            <div className="grid testimonials-grid">
              {testimonials.map((t, idx) => (
                <div key={idx} className="testimonial-card glass-panel">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p className="review-text">"{t.review}"</p>
                  <div className="student-info">
                    <h4>{t.name}</h4>
                    <span className="text-muted">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="about-section" style={{padding: '80px 0'}}>
          <div className="container flex items-center gap-8 about-flex">
            <div style={{flex: 1}}>
              <h2 className="section-title" style={{marginBottom: '20px', textAlign: 'left'}}>Who We Are</h2>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '15px'}}>
                At <strong>Career Elite Academy</strong>, we don't just teach code—we build careers. Founded with the mission to bridge the gap between academic education and industry requirements, we have rapidly become a premier destination for tech education.
              </p>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '25px'}}>
                Our state-of-the-art curriculum is continuously updated by industry veterans from top MNCs. Whether you're starting from scratch or upskilling, our 1-to-1 mentorship ensures you're never left behind.
              </p>

            </div>
            <div style={{flex: 1}}>
              <img src="/about-us.png" alt="Students collaborating" style={{width:'100%', borderRadius:'20px', boxShadow:'0 10px 30px rgba(0,0,0,0.5)'}} />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="faq-section glass-panel" style={{margin: '40px 24px', padding: '60px 0', borderRadius:'24px'}}>
          <div className="container">
            <h2 className="section-title text-center" style={{marginBottom: '40px'}}>Frequently Asked Questions</h2>
            <div className="grid faq-grid" style={{gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
              <div>
                <h4 style={{color:'var(--primary-color)', marginBottom:'10px'}}>Do I need prior coding experience?</h4>
                <p style={{color:'var(--text-muted)'}}>Not at all! Our courses are designed to take you from zero to hero. We start with the absolute basics before diving into advanced frameworks.</p>
              </div>
              <div>
                <h4 style={{color:'var(--primary-color)', marginBottom:'10px'}}>Is the placement guarantee real?</h4>
                <p style={{color:'var(--text-muted)'}}>We provide 100% Placement Assistance. We don't stop until you get an offer. This includes resume building, HR mock interviews, and direct referrals to our hiring partners.</p>
              </div>
              <div>
                <h4 style={{color:'var(--primary-color)', marginBottom:'10px'}}>What if I miss a live class?</h4>
                <p style={{color:'var(--text-muted)'}}>Every live class is recorded and uploaded to your student portal within 24 hours. You will have lifetime access to these recordings.</p>
              </div>
              <div>
                <h4 style={{color:'var(--primary-color)', marginBottom:'10px'}}>Are EMI options available for fees?</h4>
                <p style={{color:'var(--text-muted)'}}>Yes! We offer flexible, no-cost EMI options so that financial constraints never get in the way of your education.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Gen Form Section */}
        <section className="lead-gen-section">
          <div className="container">
            <div className="glass-panel" style={{padding: '50px', textAlign: 'center', margin: '40px 0 80px 0'}}>
              <h2 className="section-title" style={{marginBottom: '15px'}}>Ready to Launch Your Tech Career?</h2>
              <p className="hero-subtitle">Request a free callback from our career counselors to discuss your goals.</p>
              <form className="lead-form" onSubmit={(e) => { 
                e.preventDefault(); 
                const name = e.target.elements[0].value;
                const phone = e.target.elements[1].value;
                const course = e.target.elements[2].options[e.target.elements[2].selectedIndex].text;
                const text = `Hi Career Elite Academy! My name is ${name}. My number is ${phone}. I am very interested in the ${course} course and would like a callback.`;
                window.open(`https://wa.me/916366764530?text=${encodeURIComponent(text)}`, '_blank');
              }}>
                <input type="text" placeholder="Your Name" required className="form-input" />
                <input type="tel" placeholder="Your Phone Number" required className="form-input" />
                <select className="form-input" required>
                  <option value="">Select Course of Interest</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.title}>{course.title}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                <button type="submit" className="btn btn-primary" style={{padding: '14px 40px'}}>Connect on WhatsApp</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col" style={{maxWidth: '300px'}}>
              <img src="/logo.jpg" alt="Career Elite Academy" className="logo-img-footer" style={{marginBottom: '15px'}} />
              <p style={{color: 'var(--text-muted)', fontSize: '0.95rem'}}>
                Empowering the next generation of tech leaders with cutting-edge skills and unparalleled career support.
              </p>
            </div>
            
            <div className="footer-col">
              <h4 className="footer-title">Contact Us</h4>
              <div className="contact-item">
                <span>📞</span> <a href="tel:6366764530">6366764530</a>
              </div>
              <div className="contact-item">
                <span>💬</span> <a href="https://wa.me/916366764530" target="_blank" rel="noreferrer">WhatsApp Us</a>
              </div>
              <div className="contact-item">
                <span>✉️</span> <a href="mailto:careerelitecademy45@gmail.com">careerelitecademy45@gmail.com</a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-title">Our Locations</h4>
              <div className="location-item">
                <span>📍</span> 
                <div>
                  <strong>Hyderabad Center</strong><br/>
                  <span className="loc-desc">Hitec City, Hyderabad, Telangana</span>
                </div>
              </div>
              <div className="location-item" style={{marginTop: '15px'}}>
                <span>📍</span> 
                <div>
                  <strong>Bangalore Center</strong><br/>
                  <span className="loc-desc">Koramangala, Bengaluru, Karnataka</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Career Elite Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/916366764530" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-whatsapp"
        title="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="35" height="35" fill="currentColor">
          <path d="M16.012 2.012c-7.72 0-14 6.28-14 14 0 2.476.643 4.872 1.868 6.966L2 30l7.218-1.892c2.02.1.082 1.892 6.794 1.892 7.72 0 14-6.28 14-14s-6.28-14-14-14zm0 25.642c-2.115 0-4.186-.543-6.023-1.564l-.43-.24-4.48 1.174 1.196-4.364-.265-.42c-1.12-1.782-1.713-3.83-1.713-5.946 0-6.236 5.074-11.31 11.31-11.31s11.31 5.074 11.31 11.31-5.074 11.31-11.31 11.31zm6.205-8.47c-.34-.17-2.013-.993-2.325-1.107-.31-.113-.538-.17-.765.17-.226.34-.877 1.107-1.076 1.334-.2.227-.4.255-.74.085-1.554-.775-2.73-1.52-3.79-3.32-.228-.385.225-.36.883-1.674.113-.227.057-.425-.028-.595-.085-.17-.765-1.843-1.048-2.523-.275-.66-.554-.57-.765-.58-.2-.01-.426-.01-.652-.01-.227 0-.595.085-.907.425s-1.19 1.162-1.19 2.834c0 1.672 1.218 3.288 1.388 3.515.17.227 2.395 3.656 5.8 5.125.81.35 1.444.56 1.937.717.813.258 1.553.22 2.138.134.654-.096 2.013-.822 2.296-1.616.283-.794.283-1.474.2-1.616-.086-.143-.312-.228-.652-.398z"/>
        </svg>
      </a>

      {/* Chatbot Popup */}
      <Chatbot />
    </>
  );
}

export default App;
