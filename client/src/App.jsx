import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ConnectionForm from './components/ConnectionForm';
import ConnectionCard from './components/ConnectionCard';
import { Search, Plus, Folder, ChevronLeft, ChevronRight } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

function App() {
    const [connections, setConnections] = useState([]);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [connectionToEdit, setConnectionToEdit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSummit, setSelectedSummit] = useState('All');

    // Pagination State
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const limit = 8; // Showing 8 cards per page

    const fetchConnections = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${API_BASE_URL}/api/connections?search=${search}&page=${page}&limit=${limit}`);
            setConnections(data.connections);
            setTotalPages(data.totalPages);
            setTotalItems(data.total);
        } catch (error) {
            console.error('Fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchConnections();
        }, 300);
        return () => clearTimeout(timer);
    }, [search, page]); // Refetch when search or page changes

    // Reset page when search changes
    useEffect(() => {
        setPage(1);
    }, [search]);

    const getSummits = () => {
        // We only have summits for the current page here. 
        // For a true "Summit" filter with pagination, the backend should return all unique summits.
        // For now, let's keep it simple.
        const summits = [...new Set(connections.map(c => c.summit || 'General'))];
        return ['All', ...summits];
    };

    const filteredConnections = connections.filter(c => {
        return selectedSummit === 'All' || (c.summit || 'General') === selectedSummit;
    });

    const handleEdit = (conn) => {
        setConnectionToEdit(conn);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const clearForm = () => {
        setShowForm(false);
        setConnectionToEdit(null);
    };

    return (
        <div style={{ background: 'var(--bg-foundation)', minHeight: '100vh', paddingBottom: '100px' }}>
            <div className="shelf-container">
                <div style={{ padding: '0 20px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '-1px', color: '#000' }}>connect.com</h1>
                </div>

                <div style={{ padding: '0 20px 16px' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-mute)' }} />
                        <input
                            className="input-modern"
                            placeholder="Search assets..."
                            style={{ paddingLeft: '40px', borderRadius: '12px', background: 'var(--bg-foundation)', border: 'none' }}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="folder-nav">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 8px', color: 'var(--text-mute)', opacity: 0.5 }}>
                        <Folder size={14} />
                    </div>
                    {getSummits().map(summit => (
                        <div
                            key={summit}
                            className={`folder-item ${selectedSummit === summit ? 'active' : ''}`}
                            onClick={() => setSelectedSummit(summit)}
                        >
                            {summit}
                        </div>
                    ))}
                </div>
            </div>

            <div>
                {showForm && (
                    <div style={{ padding: '0 16px 32px' }}>
                        <ConnectionForm
                            connectionToEdit={connectionToEdit}
                            onConnectionAdded={() => { fetchConnections(); clearForm(); }}
                            onCancel={clearForm}
                            apiBaseUrl={API_BASE_URL}
                        />
                    </div>
                )}

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-mute)', fontSize: '14px' }}>
                        Synchronizing Records...
                    </div>
                ) : (
                    <>
                        <div className="card-stack" style={{ marginTop: '20px' }}>
                            {filteredConnections.map(conn => (
                                <ConnectionCard
                                    key={conn._id}
                                    connection={conn}
                                    onDelete={fetchConnections}
                                    onEdit={() => handleEdit(conn)}
                                    apiBaseUrl={API_BASE_URL}
                                />
                            ))}
                            {filteredConnections.length === 0 && (
                                <div style={{ textAlign: 'center', padding: '120px 40px', color: 'var(--text-mute)' }}>
                                    <p style={{ fontSize: '14px', fontWeight: '500' }}>No professional records found.</p>
                                </div>
                            )}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="pagination-container">
                                <button
                                    className="page-btn"
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <span className="page-info">Page {page} of {totalPages}</span>
                                <button
                                    className="page-btn"
                                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                    disabled={page === totalPages}
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Floating Action Button */}
            {!showForm && (
                <div className="fab-container">
                    <button className="fab-button" onClick={() => setShowForm(true)}>
                        <Plus size={24} />
                        <span>New Entry</span>
                    </button>
                </div>
            )}

            {/* Footer */}
            <footer className="app-footer">
                <div className="footer-content">
                    <span className="brand-logo">connect.com</span>
                    <p>© 2026 Professional Ledger. All rights reserved.</p>
                    <div className="footer-links">
                        <span>Privacy</span>
                        <span>Terms</span>
                        <span>Support</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
