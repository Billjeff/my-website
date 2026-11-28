import { useState } from 'react';

export default function CloudKitchenSEOForm({ source = 'cloud-kitchen-seo-page' }) {
  const [status, setStatus] = useState('idle');
  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, service: 'SEO for Cloud Kitchens', source }),
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
    } catch { setStatus('error'); }
  }
  if (status === 'success') return <div className="form-success" role="status"><h3>Your request has been received.</h3><p>Rapid Scope will review your cloud kitchen website and goals.</p><button className="btn btn-ghost" type="button" onClick={() => setStatus('idle')}>Send another request</button></div>;
  return <form onSubmit={submit}>
    <div className="form-group"><label htmlFor="kitchen-name">Your name</label><input className="form-control" id="kitchen-name" name="name" autoComplete="name" maxLength={120} required /></div>
    <div className="form-group"><label htmlFor="kitchen-email">Email address</label><input className="form-control" id="kitchen-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
    <div className="form-group"><label htmlFor="kitchen-website">Cloud kitchen website</label><input className="form-control" id="kitchen-website" name="website" type="url" placeholder="https://" maxLength={2048} required /></div>
    <div className="form-group"><label htmlFor="kitchen-message">Your brands, delivery areas and goals</label><textarea className="form-control" id="kitchen-message" name="message" rows={5} maxLength={5000} required /></div>
    {status === 'error' && <p className="form-error" role="alert">Your request could not be sent. Please try again or email bilal@rapidscopemarketing.com.</p>}
    <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Request Your Cloud Kitchen Audit'}</button>
  </form>;
}
