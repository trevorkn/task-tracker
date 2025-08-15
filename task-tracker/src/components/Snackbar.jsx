import { useEffect } from 'react';
import useMessageStore from '../store/useMessageStore';

function Snackbar() {
    const message = useMessageStore(state => state.message);
    const messageType = useMessageStore(state => state.messageType);

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                useMessageStore.getState().setMessage('', '');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    if (!message) return null;

    return (
        <div className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 
            ${messageType === 'success' ? 'bg-green-700' : 'bg-red-700'} bg-opacity-70 p-4 rounded text-white`}>
            <p>{message}</p>
        </div>
    );
}

export default Snackbar;