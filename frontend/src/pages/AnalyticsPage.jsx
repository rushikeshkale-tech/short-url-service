import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { toast } from 'react-hot-toast';

export default function AnalyticsPage() {
    const { shortCode } = useParams();
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, historyRes] = await Promise.all([
                    api.get(`/url/analytics/${shortCode}`),
                    api.get(`/url/analytics/${shortCode}/history`)
                ]);
                setStats(statsRes.data);

                const processed = processHistory(historyRes.data);
                setHistory(processed);
            } catch (err) {
                toast.error('Failed to load analytics');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [shortCode]);

    const processHistory = (data) => {
        const groups = {};
        // Fill last 7 days with 0? Or just show data?
        // Let's just show raw data points for now
        data.forEach(item => {
            const date = item.clickDate.split('T')[0];
            groups[date] = (groups[date] || 0) + 1;
        });

        return Object.keys(groups).map(date => ({
            date,
            clicks: groups[date]
        })).sort((a, b) => new Date(a.date) - new Date(b.date));
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;
    if (!stats) return <div className="p-8 text-center">Data not found</div>;

    return (
        <div className="space-y-8 animate-fade-in relative z-10">
            <h1 className="text-3xl font-bold text-white tracking-tight">Analytics for <span className="text-primary">{shortCode}</span></h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Clicks" value={stats.clickCount} />
                <StatCard title="Original URL" value={stats.originalUrl} truncate />
                <StatCard title="Expires" value={stats.expirationDate ? new Date(stats.expirationDate).toLocaleDateString() : 'Never'} />
            </div>

            <div className="glass-card p-8">
                <h2 className="text-xl font-bold mb-6 text-white">Click Trends</h2>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={history}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="date" stroke="#94a3b8" />
                            <YAxis allowDecimals={false} stroke="#94a3b8" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                                itemStyle={{ color: '#818cf8' }}
                            />
                            <Line type="monotone" dataKey="clicks" stroke="#818cf8" strokeWidth={3} activeDot={{ r: 8, fill: '#6366f1' }} dot={{ fill: '#3730a3', strokeWidth: 0 }} />
                        </LineChart>
                    </ResponsiveContainer>
                    {history.length === 0 && <p className="text-center text-slate-500 mt-4 h-full flex items-center justify-center">No clicks yet.</p>}
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, truncate }) {
    return (
        <div className="glass-card p-6 border-l-4 border-l-primary/50">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{title}</h3>
            <p className={`text-2xl font-bold text-white ${truncate ? 'truncate' : ''}`} title={truncate ? value : ''}>
                {value}
            </p>
        </div>
    );
}
