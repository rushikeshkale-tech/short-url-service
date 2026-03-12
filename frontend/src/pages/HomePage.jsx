import URLShortenerForm from '../components/URLShortenerForm';

export default function HomePage() {
    return (
        <div className="container hero-section animate-fade-in">
            <div className="text-center" style={{marginBottom: '4rem'}}>
                <div className="hero-badge">
                    <span>✨ Simple. Fast. Secure.</span>
                </div>
                
                <h1 className="hero-title">
                    Shorten your links with <span style={{color: 'var(--primary)'}}>superpowers</span>
                </h1>
                
                <p className="hero-subtitle">
                    Transform your long, messy URLs into short, memorable links. Track clicks and manage your audience in one place.
                </p>
            </div>

            <div style={{width: '100%', marginBottom: '5rem', position: 'relative', zIndex: 10}}>
                <URLShortenerForm />
            </div>

            <div className="features-grid">
                <FeatureCard 
                    title="⚡ Lightning Fast" 
                    desc="Instant redirection with our optimized global infrastructure." 
                />
                <FeatureCard 
                    title="📊 Deep Analytics" 
                    desc="Track every click, location, and device in real-time." 
                />
                <FeatureCard 
                    title="🛡️ Enterprise Security" 
                    desc="Bank-grade encryption and custom alias protection." 
                />
            </div>
        </div>
    );
}

function FeatureCard({ title, desc }) {
    return (
        <div className="feature-card">
            <h3 style={{marginBottom: '0.5rem', fontSize: '1.25rem', fontWeight: 600}}>{title}</h3>
            <p style={{color: 'var(--text-secondary)', lineHeight: '1.6'}}>{desc}</p>
        </div>
    );
}
