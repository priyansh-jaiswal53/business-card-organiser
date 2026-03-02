import React, { useState } from 'react';
import axios from 'axios';
import { Upload, Plus, Check } from 'lucide-react';

const ConnectionForm = ({ onConnectionAdded, connectionToEdit, onCancel, apiBaseUrl }) => {
    const [formData, setFormData] = useState({
        companyName: connectionToEdit?.companyName || '',
        description: connectionToEdit?.description || '',
        email: connectionToEdit?.email || '',
        contactNumber: connectionToEdit?.contactNumber || '',
        address: connectionToEdit?.address || '',
        website: connectionToEdit?.website || '',
        contactPerson: connectionToEdit?.contactPerson || '',
        summit: connectionToEdit?.summit || 'General'
    });
    const [imageFiles, setImageFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState(connectionToEdit?.imagePaths?.map(path => `http://localhost:5000${path}`) || []);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files).slice(0, 5);
        if (files.length > 0) {
            setImageFiles(files);
            const urls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(urls);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        const formattedData = { ...formData };
        if (formattedData.website && !/^https?:\/\//i.test(formattedData.website)) {
            formattedData.website = `https://${formattedData.website}`;
        }

        Object.keys(formattedData).forEach(key => data.append(key, formattedData[key]));
        imageFiles.forEach(file => data.append('images', file));

        if (connectionToEdit) {
            // Keep track of existing images if we didn't upload new ones? 
            // For simplicity, let's say if you upload new ones, they replace. 
            // Or if you don't, we keep old ones.
            if (imageFiles.length === 0) {
                data.append('existingImages', JSON.stringify(connectionToEdit.imagePaths));
            }
        }

        try {
            if (connectionToEdit) {
                await axios.put(`${apiBaseUrl}/api/connections/${connectionToEdit._id}`, data);
            } else {
                await axios.post(`${apiBaseUrl}/api/connections`, data);
            }
            onConnectionAdded();
        } catch (error) {
            console.error('Error saving connection:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="squircle p-8 animate-in" style={{ maxWidth: '640px', margin: '0 auto', background: '#fff', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '600' }}>{connectionToEdit ? 'Edit Asset' : 'New Registry'}</h2>
                {onCancel && <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'var(--text-mute)', cursor: 'pointer' }}>Cancel</button>}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                        <label style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-mute)', display: 'block', marginBottom: '8px' }}>Company</label>
                        <input className="input-modern" name="companyName" value={formData.companyName} onChange={handleChange} required />
                    </div>
                    <div>
                        <label style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-mute)', display: 'block', marginBottom: '8px' }}>Contact Person</label>
                        <input className="input-modern" name="contactPerson" value={formData.contactPerson} onChange={handleChange} required />
                    </div>
                </div>

                <div>
                    <label style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-mute)', display: 'block', marginBottom: '8px' }}>Summit / Folder</label>
                    <input className="input-modern" name="summit" value={formData.summit} onChange={handleChange} placeholder="e.g. CES 2026, TechCrunch..." />
                </div>

                <textarea className="input-modern" placeholder="Bio / Professional Info" name="description" style={{ minHeight: '80px' }} value={formData.description} onChange={handleChange} />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <input className="input-modern" placeholder="Email" type="email" name="email" value={formData.email} onChange={handleChange} />
                    <input className="input-modern" placeholder="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <input className="input-modern" placeholder="Website" name="website" value={formData.website} onChange={handleChange} />
                    <input className="input-modern" placeholder="Address" name="address" value={formData.address} onChange={handleChange} />
                </div>

                <div style={{ position: 'relative' }}>
                    <input type="file" id="imageUpload" style={{ display: 'none' }} onChange={handleImageChange} accept="image/*" multiple />
                    <label htmlFor="imageUpload" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '30px 20px', border: '2px dashed var(--border-medium)', borderRadius: '16px', cursor: 'pointer', background: '#fafafa' }}>
                        {previewUrls.length > 0 ? (
                            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', width: '100%', padding: '5px' }}>
                                {previewUrls.map((url, i) => (
                                    <img key={i} src={url} alt={`Preview ${i}`} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                                ))}
                            </div>
                        ) : (
                            <>
                                <Upload size={20} color="var(--text-mute)" />
                                <span style={{ fontSize: '13px', color: 'var(--text-mute)' }}>Upload Business Card Photos (Max 5)</span>
                            </>
                        )}
                    </label>
                </div>

                <button className="pill-btn pill-btn-primary" type="submit" disabled={loading} style={{ justifyContent: 'center', padding: '16px' }}>
                    {loading ? 'Synchronizing...' : (connectionToEdit ? 'Update Details' : 'Finalize Registry')}
                </button>
            </form>
        </div>
    );
};

export default ConnectionForm;
