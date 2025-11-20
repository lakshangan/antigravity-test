import React from 'react';
import { Search, ShoppingBag, Apple } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
    const location = useLocation();

    const navItems = [
        { name: 'Store', path: '/' },
        { name: 'Mac', path: '/mac' },
        { name: 'iPad', path: '/ipad' },
        { name: 'iPhone', path: '/iphone' },
        { name: 'Watch', path: '/watch' },
        { name: 'AirPods', path: '/airpods' },
    ];

    return (
        <div style={{
            position: 'fixed',
            top: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            width: 'fit-content',
        }}>
            <nav style={{
                padding: '0.8rem 2.5rem',
                display: 'flex',
                gap: '3rem',
                alignItems: 'center',
                background: 'rgba(10, 10, 10, 0.6)', // Darker, more premium glass
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: '100px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                color: '#e5e5e5'
            }}>
                <Link to="/" style={{ color: 'white', display: 'flex', alignItems: 'center', transition: 'transform 0.2s' }}>
                    {/* Apple Logo SVG or Icon */}
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.64-.83 1.11-1.96 1-2.97-1 .05-2.19.69-2.9 1.51-.56.65-1.04 1.86-.93 2.87.99.08 2.12-.49 2.83-1.41" />
                    </svg>
                </Link>

                <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', margin: 0, padding: 0, fontSize: '0.85rem', fontWeight: '500', letterSpacing: '0.02em' }}>
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link
                                to={item.path}
                                style={{
                                    textDecoration: 'none',
                                    color: location.pathname === item.path ? '#fff' : '#a1a1a6',
                                    transition: 'color 0.3s ease',
                                    position: 'relative'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => {
                                    if (location.pathname !== item.path) e.target.style.color = '#a1a1a6';
                                }}
                            >
                                {item.name}
                                {location.pathname === item.path && (
                                    <span style={{
                                        position: 'absolute',
                                        bottom: '-4px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        width: '4px',
                                        height: '4px',
                                        background: 'white',
                                        borderRadius: '50%'
                                    }} />
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', color: '#a1a1a6' }}>
                    <Search size={16} style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#a1a1a6'} />
                    <ShoppingBag size={16} style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#a1a1a6'} />
                </div>
            </nav>
        </div>
    );
}
