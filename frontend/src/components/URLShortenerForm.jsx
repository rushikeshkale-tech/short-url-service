import { useState } from 'react';
import axios from 'axios';
import { Copy, Check, ArrowRight, ExternalLink, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { QRCodeSVG } from 'qrcode.react';

export default function URLShortenerForm() {
    const [originalUrl, setOriginalUrl] = useState('');
    const [customAlias, setCustomAlias] = useState('');
    const [shortUrl, setShortUrl] = useState(null);
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const endpoint = 'http://localhost:8080/api/url';
            
            const payload = { originalUrl };
            if (user && customAlias) payload.customAlias = customAlias;

            const response = await axios.post(endpoint, payload, {
                headers: user ? { Authorization: `Bearer ${localStorage.getItem('token')}` } : {}
            });

            setShortUrl(response.data.shortUrl);
            toast.success('Link shortened successfully!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to shorten URL');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        toast.success('Copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="container" style={{maxWidth: '800px', position: 'relative', zIndex: 10}}>
            <div className="card card-padding">
                <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                    <div className="input-group">
                        <label className="input-label">Original URL</label>
                        <div style={{position: 'relative'}}>
                            <input
                                type="url"
                                required
                                placeholder="https://example.com/very-long-url..."
                                className="input-field"
                                style={{paddingLeft: '2.5rem'}}
                                value={originalUrl}
                                onChange={(e) => setOriginalUrl(e.target.value)}
                            />
                            <LinkIcon style={{position: 'absolute', left: '0.75rem', top: '0.8rem', width: '1.25rem', height: '1.25rem', color: 'var(--text-secondary)'}} />
                        </div>
                    </div>

                    {user && (
                        <div className="input-group">
                            <label className="input-label">Custom Alias (Optional)</label>
                            <div style={{display: 'flex', alignItems: 'stretch', border: '1px solid var(--border-color)', borderRadius: 'var(--radius)', overflow: 'hidden'}}>
                                <div style={{backgroundColor: 'var(--bg-input)', padding: '0 1rem', display: 'flex', alignItems: 'center', borderRight: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500}}>
                                    short.link/
                                </div>
                                <input
                                    type="text"
                                    placeholder="memorable"
                                    style={{flex: 1, border: 'none', padding: '0.75rem 1rem', fontSize: '1rem', backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', outline: 'none'}}
                                    value={customAlias}
                                    onChange={(e) => setCustomAlias(e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                    
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="btn btn-primary"
                        style={{width: '100%', height: '3.5rem', fontSize: '1.125rem'}}
                    >
                        {loading ? 'Shortening...' : 'Shorten URL'}
                        {!loading && <ArrowRight style={{marginLeft: '0.5rem', width: '1.25rem', height: '1.25rem'}} />}
                    </button>
                    {!user && (
                        <p style={{textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '1rem'}}>
                            Login to track analytics, manage URLs and more!
                        </p>
                    )}
                </form>

                {shortUrl && (
                    <div className="animate-fade-in" style={{marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)'}}>
                        <div className="card" style={{padding: '1.5rem', backgroundColor: 'var(--bg-body)'}}>
                            <div className="md:flex" style={{gap: '2rem', alignItems: 'center'}}>
                                <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                                    <p style={{fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Your Short Link</p>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)'}}>
                                        <div style={{flex: 1, padding: '0.5rem 1rem', fontFamily: 'monospace', fontSize: '1.125rem', color: 'var(--primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                                            {shortUrl}
                                        </div>
                                        <button
                                            onClick={copyToClipboard}
                                            className="btn"
                                            style={{backgroundColor: copied ? '#22c55e' : 'var(--bg-body)', color: copied ? '#fff' : 'var(--text-secondary)'}}
                                        >
                                            {copied ? <Check style={{width: '1.25rem', height: '1.25rem'}} /> : <Copy style={{width: '1.25rem', height: '1.25rem'}} />}
                                        </button>
                                    </div>
                                    <a 
                                        href={shortUrl} 
                                        target="_blank" 
                                        rel="noreferrer"
                                        style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)', textDecoration: 'none'}}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                                    >
                                        <ExternalLink style={{width: '1rem', height: '1rem'}} /> Visit Link
                                    </a>
                                </div>
                                <div className="hidden md:flex justify-center" style={{padding: '1rem', backgroundColor: '#fff', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)'}}>
                                    <QRCodeSVG value={shortUrl} size={128} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
