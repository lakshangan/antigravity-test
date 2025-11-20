import React from 'react';
import { motion } from 'framer-motion';

export function Ipad() {
    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: '#000',
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column'
        }}>
            <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ fontSize: '4rem', fontWeight: '800' }}
            >
                iPad Pro
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: '1.5rem', color: '#888' }}
            >
                Lovable. Drawable. Magical.
            </motion.p>
        </div>
    );
}
