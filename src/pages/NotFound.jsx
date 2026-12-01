import { Link } from 'react-router-dom';
export default function NotFound() { return <main className="container not-found"><span>404</span><h1>Wrong turn, player.</h1><p>This page doesn't exist in this universe.</p><Link to="/" className="btn btn-primary">Return to base ↗</Link></main>; }
