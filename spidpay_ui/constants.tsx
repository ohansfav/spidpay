
import React from 'react';

export const COLORS = {
  accent: '#FFB3C7',
  accentSoft: 'rgba(255, 179, 199, 0.1)',
  primary: '#0B0F1A',
  primarySoft: '#161B2A',
  background: '#F7F8FA',
  success: '#2ECC71',
  warning: '#F4C430',
  error: '#E74C3C',
  border: '#E5E7EB'
};

export const Logo = ({ size = 32, color = COLORS.accent }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Abstract Node-Based Web Symbol */}
    <circle cx="50" cy="50" r="12" fill={color} />
    <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.3" />
    
    {/* Peripheral Nodes */}
    <circle cx="50" cy="15" r="5" fill={COLORS.primary} stroke={color} strokeWidth="2" />
    <circle cx="85" cy="50" r="5" fill={COLORS.primary} stroke={color} strokeWidth="2" />
    <circle cx="50" cy="85" r="5" fill={COLORS.primary} stroke={color} strokeWidth="2" />
    <circle cx="15" cy="50" r="5" fill={COLORS.primary} stroke={color} strokeWidth="2" />
    
    {/* Connecting Lines */}
    <path d="M50 20V38M80 50H62M50 80V62M20 50H38" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M25 25L42 42M75 75L58 58M25 75L42 58M75 25L58 42" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  ),
  Payments: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
  ),
  Markets: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
  ),
  Marketplace: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
  ),
  AI: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
  ),
};
