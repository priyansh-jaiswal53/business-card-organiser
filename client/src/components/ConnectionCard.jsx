import React, { useState } from 'react';
import { Mail, Phone, Globe, Trash2, Edit3, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';
import Modal from './Modal';

const ConnectionCard = ({ connection, onDelete, onEdit, apiBaseUrl }) => {
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isPhotoOpen, setIsPhotoOpen] = useState(false);

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (window.confirm('Delete this professional record?')) {
            try {
                await axios.delete(`${apiBaseUrl}/api/connections/${connection._id}`);
                onDelete();
            } catch (error) {
                console.error('Error:', error);
            }
        }
    };

    return (
        <>
            <div className="business-card animate-in" onClick={() => setIsDetailOpen(true)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div className="card-logo">Connection Asset</div>
                    {connection.imagePaths?.length > 0 && (
                        <div style={{ color: 'var(--accent-active)', opacity: 0.4 }}>
                            <ImageIcon size={14} />
                        </div>
                    )}
                </div>

                <div className="card-company">{connection.companyName}</div>
                <div className="card-person">{connection.contactPerson || 'Representative'}</div>

                <div className="card-footer">
                    <div className="card-contact">
                        {connection.email && <div>{connection.email}</div>}
                        {connection.website && (
                            <div>
                                {(() => {
                                    try { return new URL(connection.website).hostname; }
                                    catch { return connection.website.replace(/^https?:\/\//, '').split('/')[0]; }
                                })()}
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            className="pill-btn pill-btn-secondary"
                            style={{ padding: '6px', borderRadius: '8px' }}
                            onClick={(e) => { e.stopPropagation(); onEdit(); }}
                        >
                            <Edit3 size={14} />
                        </button>
                        <button
                            className="pill-btn pill-btn-secondary"
                            style={{ padding: '6px', borderRadius: '8px' }}
                            onClick={(e) => { e.stopPropagation(); handleDelete(e); }}
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Details Modal */}
            <Modal isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} title={connection.companyName}>
                <div style={{ display: 'grid', gap: '24px' }}>
                    <div>
                        <h4 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-mute)', marginBottom: '8px' }}>Representative</h4>
                        <p style={{ fontSize: '18px', fontWeight: '600' }}>{connection.contactPerson}</p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-mute)', marginBottom: '8px' }}>About</h4>
                        <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--text-main)' }}>
                            {connection.description || 'Institutional profile recorded.'}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {connection.email && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Mail size={16} color="var(--text-mute)" />
                                <span style={{ fontSize: '14px' }}>{connection.email}</span>
                            </div>
                        )}
                        {connection.contactNumber && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Phone size={16} color="var(--text-mute)" />
                                <span style={{ fontSize: '14px' }}>{connection.contactNumber}</span>
                            </div>
                        )}
                        {connection.address && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', gridColumn: '1 / -1' }}>
                                <Folder size={16} color="var(--text-mute)" />
                                <span style={{ fontSize: '14px' }}>{connection.address}</span>
                            </div>
                        )}
                        {connection.website && (
                            <a href={connection.website} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'var(--accent-active)' }}>
                                <Globe size={16} />
                                <span style={{ fontSize: '14px', fontWeight: '600' }}>
                                    {(() => {
                                        try { return new URL(connection.website).hostname; }
                                        catch { return connection.website.replace(/^https?:\/\//, '').split('/')[0]; }
                                    })()}
                                </span>
                                <ArrowUpRight size={14} />
                            </a>
                        )}
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h4 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-mute)' }}>Visual Assets</h4>
                            <button className="pill-btn pill-btn-secondary" style={{ padding: '4px 12px', fontSize: '11px' }} onClick={() => setIsPhotoOpen(true)}>View Full Gallery</button>
                        </div>
                        <div className="gallery-grid">
                            {connection.imagePaths?.slice(0, 3).map((path, i) => (
                                <div key={i} className="gallery-item">
                                    <img
                                        src={path.startsWith('http') ? path : `${apiBaseUrl}${path}`}
                                        alt={`Asset ${i}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Photo Gallery Modal */}
            <Modal isOpen={isPhotoOpen} onClose={() => setIsPhotoOpen(false)} title="Asset Gallery">
                <div className="gallery-grid" style={{ gridTemplateColumns: '1fr' }}>
                    {connection.imagePaths?.map((path, i) => (
                        <div key={i} style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-light)', marginBottom: '16px' }}>
                            <img
                                src={path.startsWith('http') ? path : `${apiBaseUrl}${path}`}
                                alt={`Asset ${i}`}
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    ))}
                </div>
            </Modal>
        </>
    );
};

export default ConnectionCard;
