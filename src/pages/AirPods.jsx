import React from 'react';
import { motion } from 'framer-motion';

export function AirPods() {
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
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ fontSize: '4rem', fontWeight: '800' }}
            >
                AirPods Pro
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: '1.5rem', color: '#888' }}
            >
                Adaptive Audio. Now playing.
            </motion.p>
        </div>
    );
}
