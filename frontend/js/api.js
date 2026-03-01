const BASE_URL = 'http://localhost:8080';

// Global specific methods to handle loading and toast UI

/**
 * Shows a loading overlay
 */
function showLoader() {
    let loader = document.getElementById('global-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'global-loader';
        loader.className = 'loader-overlay';
        loader.innerHTML = `
            <div class="spinner spinner-primary"></div>
            <p class="mt-4 font-semibold text-primary">Processing...</p>
        `;
        document.body.appendChild(loader);
    }
    loader.classList.add('active');
}

/**
 * Hides the loading overlay
 */
function hideLoader() {
    const loader = document.getElementById('global-loader');
    if (loader) {
        loader.classList.remove('active');
    }
}

/**
 * Displays a toast notification
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'error', 'warning'
 */
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Icon based on type
    let icon = '';
    if (type === 'success') icon = '✓';
    else if (type === 'error') icon = '✕';
    else if (type === 'warning') icon = '⚠';

    toast.innerHTML = `
        <div style="font-weight:bold; font-size:1.2rem;">${icon}</div>
        <div>${message}</div>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Remove after 3s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Standardized fetch wrapper to interact with the backend
 */
async function apiCall(endpoint, options = {}) {
    showLoader();
    try {
        const defaultHeaders = {
            'Content-Type': 'application/json',
        };

        const config = {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
        };

        const response = await fetch(`${BASE_URL}${endpoint}`, config);

        // Attempt to parse JSON, or fallback to text (since backend sometimes returns Strings)
        let data;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            data = await response.json();
        } else {
            data = await response.text();
        }

        if (!response.ok) {
            // Handle HTTP errors
            const errorMsg = data.message || typeof data === 'string' ? data : 'An error occurred';
            throw new Error(errorMsg);
        }

        return data;

    } catch (error) {
        console.error('API Error:', error);
        throw error;
    } finally {
        hideLoader();
    }
}

/**
 * Setup Sidebar toggles for mobile view
 */
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });
    }

    // Handle logout visually from anywhere
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('customerId');
            localStorage.removeItem('adminRole');
            window.location.href = 'index.html';
        });
    }
});
