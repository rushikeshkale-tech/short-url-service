import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Copy, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export default function MyURLsPage() {
    const [urls, setUrls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        fetchUrls();
    }, [page]);

    const fetchUrls = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/url/my-urls?page=${page}&size=10`);
            setUrls(res.data.content);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            toast.error('Failed to fetch URLs');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (shortUrl) => {
        navigator.clipboard.writeText(shortUrl);
        toast.success('Copied!');
    };

    return (
        <div className="container animate-fade-in" style={{paddingTop: '2rem', paddingBottom: '2rem'}}>
            <div style={{marginBottom: '1.5rem'}}>
                <h1>My URLs</h1>
            </div>

            <div className="card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Original URL</th>
                            <th>Short Link</th>
                            <th style={{textAlign: 'center'}}>Clicks</th>
                            <th style={{textAlign: 'center'}}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)'}}>Loading...</td></tr>
                        ) : urls.length === 0 ? (
                            <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)'}}>No URLs found.</td></tr>
                        ) : (
                            urls.map((url) => (
                                <tr key={url.shortCode}>
                                    <td style={{maxWidth: '300px'}}>
                                        <div style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}} title={url.originalUrl}>
                                            {url.originalUrl}
                                        </div>
                                    </td>
                                    <td>
                                        <a href={url.shortUrl} target="_blank" rel="noreferrer" style={{color: 'var(--primary)', fontWeight: 500, textDecoration: 'none'}}>
                                            {url.shortUrl}
                                        </a>
                                    </td>
                                    <td style={{textAlign: 'center', fontWeight: 600}}>
                                        {url.clickCount}
                                    </td>
                                    <td>
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => copyToClipboard(url.shortUrl)}
                                                className="btn btn-icon-only btn-secondary"
                                                title="Copy"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                            <Link
                                                to={`/analytics/${url.shortCode}`}
                                                className="btn btn-icon-only btn-secondary"
                                                title="Analytics"
                                            >
                                                <BarChart2 className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div style={{padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-body)'}}>
                        <button
                            disabled={page === 0}
                            onClick={() => setPage(p => p - 1)}
                            className="btn btn-secondary"
                            style={{padding: '0.25rem 0.75rem', fontSize: '0.875rem'}}
                        >
                            Previous
                        </button>
                        <span style={{display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                            Page {page + 1} of {totalPages}
                        </span>
                        <button
                            disabled={page === totalPages - 1}
                            onClick={() => setPage(p => p + 1)}
                            className="btn btn-secondary"
                            style={{padding: '0.25rem 0.75rem', fontSize: '0.875rem'}}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
