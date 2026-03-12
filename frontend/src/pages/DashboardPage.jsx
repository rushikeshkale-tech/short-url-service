import { Link } from 'react-router-dom';
import URLShortenerForm from '../components/URLShortenerForm';

export default function DashboardPage() {
    return (
        <div className="container animate-fade-in" style={{paddingTop: '2rem'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem'}}>
                <h1>Dashboard</h1>
                <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Manage your links</div>
            </div>
            
            <div className="card card-padding" style={{marginBottom: '2rem'}}>
                <h2 style={{marginBottom: '1.5rem'}}>Create New Link</h2>
                <div>
                    <URLShortenerForm />
                </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem'}}>
                <Link to="/my-urls" className="card card-padding card-hover" style={{textDecoration: 'none', display: 'block'}}>
                    <h3 style={{marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                        Manage Links <span style={{color: 'var(--primary)'}}>&rarr;</span>
                    </h3>
                    <p style={{color: 'var(--text-secondary)'}}>View performance metrics, edit or delete your existing short links.</p>
                </Link>
                
                <div style={{padding: '2rem', borderRadius: 'var(--radius)', border: '2px dashed var(--border-color)', backgroundColor: 'var(--bg-body)', opacity: 0.7}}>
                    <h3 style={{marginBottom: '0.5rem', color: 'var(--text-secondary)'}}>Pro Features</h3>
                    <p style={{color: 'var(--text-secondary)'}}>Team collaboration and API access coming soon.</p>
                </div>
            </div>
        </div>
    )
}
