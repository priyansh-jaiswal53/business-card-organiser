import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content animate-in" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal" onClick={onClose}>
                    <X size={20} />
                </button>
                <div style={{ padding: '40px' }}>
                    {title && <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>{title}</h2>}
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
