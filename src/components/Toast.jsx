import { useState, useEffect } from 'react';
import { IoCheckmarkCircle, IoCloseCircle, IoWarning, IoInformationCircle, IoClose } from 'react-icons/io5';

let addToast;

const Toast = () => {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        addToast = (message, type = 'info') => {
            const id = Date.now();
            const newToast = { id, message, type };

            setToasts(prev => [...prev, newToast]);

            setTimeout(() => {
                setToasts(prev => prev.filter(toast => toast.id !== id));
            }, 4000);
        };
    }, []);

    const removeToast = (id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success':
                return <IoCheckmarkCircle size={20} />;
            case 'error':
                return <IoCloseCircle size={20} />;
            case 'warning':
                return <IoWarning size={20} />;
            case 'info':
            default:
                return <IoInformationCircle size={20} />;
        }
    };

    const getTitle = (type) => {
        switch (type) {
            case 'success':
                return 'Success';
            case 'error':
                return 'Error';
            case 'warning':
                return 'Warning';
            case 'info':
            default:
                return 'Info';
        }
    };

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast ${toast.type}`}>
                    <div className="toast-icon">{getIcon(toast.type)}</div>
                    <div className="toast-content">
                        <div className="toast-title">{getTitle(toast.type)}</div>
                        <div className="toast-message">{toast.message}</div>
                    </div>
                    <button
                        className="toast-close"
                        onClick={() => removeToast(toast.id)}
                    >
                        <IoClose size={18} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export { addToast };
export default Toast;
