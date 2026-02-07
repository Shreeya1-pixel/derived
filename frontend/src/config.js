// API Configuration
// Use environment variables or fallback to localhost
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
// Automatically determine WebSocket URL from BASE_URL if not explicitly set
const WS_URL = import.meta.env.VITE_WS_URL || BASE_URL.replace(/^http/, 'ws');

export const API_CONFIG = {
    BASE_URL: BASE_URL,
    API_VERSION: '/api/v1',
    WS_URL: WS_URL,
};

export const getApiUrl = (endpoint) => {
    // Ensure no double slashes
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    const cleanVersion = API_CONFIG.API_VERSION.endsWith('/') ? API_CONFIG.API_VERSION : `${API_CONFIG.API_VERSION}/`;
    return `${API_CONFIG.BASE_URL}${cleanVersion}${cleanEndpoint}`;
};

export const getWsUrl = (endpoint) => {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    const cleanVersion = API_CONFIG.API_VERSION.endsWith('/') ? API_CONFIG.API_VERSION : `${API_CONFIG.API_VERSION}/`;
    return `${API_CONFIG.WS_URL}${cleanVersion}${cleanEndpoint}`;
};
