import { useEffect, useState } from 'react';
export default function Toast() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    const handler = event => { setMessage(event.detail); window.clearTimeout(window.__gvToast); window.__gvToast = window.setTimeout(() => setMessage(''), 2600); };
    window.addEventListener('gamevault-toast', handler);
    return () => window.removeEventListener('gamevault-toast', handler);
  }, []);
  return message ? <div className="toast" role="status">✓ &nbsp;{message}</div> : null;
}
