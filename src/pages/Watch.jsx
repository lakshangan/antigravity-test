import React from 'react';
import { motion } from 'framer-motion';

export function Watch() {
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
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: '4rem', fontWeight: '800' }}
            >
                Apple Watch
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: '1.5rem', color: '#888' }}
            >
                Smarter. Brighter. Mightier.
            </motion.p>
        </div>
    );
}
