import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function Store() {
    const products = [
        { name: 'Mac', img: '💻', path: '/mac' },
        { name: 'iPhone', img: '📱', path: '/iphone' },
        { name: 'iPad', img: '🖊️', path: '/ipad' },
        { name: 'Apple Watch', img: '⌚', path: '/watch' },
        { name: 'AirPods', img: '🎧', path: '/airpods' },
    ];

    return (
        <div style={{
            minHeight: '100vh',
            background: '#000',
            color: 'white',
            paddingTop: '8rem',
            paddingLeft: '2rem',
            paddingRight: '2rem'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '3.5rem', fontWeight: '700', marginBottom: '3rem' }}
                >
                    Store. <span style={{ color: '#888' }}>The best way to buy the products you love.</span>
                </motion.h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    {products.map((product, index) => (
                        <Link to={product.path} key={product.name} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                style={{
                                    background: '#1c1c1e',
                                    borderRadius: '18px',
                                    padding: '2rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    cursor: 'pointer'
                                }}
                            >
                                <span style={{ fontSize: '3rem' }}>{product.img}</span>
                                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{product.name}</span>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
