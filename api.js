// ============================================================
// DRIVEEASY - API Client (api.js)
// ============================================================

const API = 'api';

// ---- Session token helpers ----
function setSessionUserId(id) {
    try { localStorage.setItem('de_session_uid', String(id)); } catch(e){}
}
function getSessionUserId() {
    try { return localStorage.getItem('de_session_uid') || ''; } catch(e){ return ''; }
}
function clearSessionUserId() {
    try { localStorage.removeItem('de_session_uid'); } catch(e){}
}
function getSessionEmail() {
    try { return localStorage.getItem('de_user_email') || ''; } catch(e){ return ''; }
}

// ---- Generic fetch wrapper ----
async function apiFetch(url, options = {}) {
    const uid   = getSessionUserId();
    const email = getSessionEmail();
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (uid)   headers['X-Session-Token'] = uid;
    if (email) headers['X-User-Email']    = email;
    const res = await fetch(url, { credentials: 'include', headers, ...options });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Request failed');
    return json.data;
}

// ============================================================
// AUTH
// ============================================================
const Auth = {
    signup: (full_name, email, password, phone) =>
        apiFetch(`${API}/auth.php?action=signup`, {
            method: 'POST',
            body: JSON.stringify({ full_name, email, password, phone })
        }).then(data => { if (data && data.id) setSessionUserId(data.id); return data; }),

    login: (email, password) =>
        apiFetch(`${API}/auth.php?action=login`, {
            method: 'POST',
            body: JSON.stringify({ email, password })
        }).then(data => { if (data && data.id) setSessionUserId(data.id); return data; }),

    logout: () => {
        clearSessionUserId();
        return apiFetch(`${API}/auth.php?action=logout`, { method: 'POST' });
    },

    me: () => apiFetch(`${API}/auth.php?action=me`),

    update: (full_name, phone, city) =>
        apiFetch(`${API}/auth.php?action=update`, {
            method: 'PUT',
            body: JSON.stringify({ full_name, phone, city })
        })
};

// ============================================================
// VEHICLES
// ============================================================
const VehiclesAPI = {
    list: (filters = {}) => {
        const params = new URLSearchParams();
        if (filters.city)  params.set('city',  filters.city);
        if (filters.type)  params.set('type',  filters.type);
        if (filters.brand) params.set('brand', filters.brand);
        return apiFetch(`${API}/vehicles.php?${params}`);
    },
    get: (id) => apiFetch(`${API}/vehicles.php?id=${id}`)
};

// ============================================================
// OFFICES
// ============================================================
const OfficesAPI = {
    byCity: (city) => apiFetch(`${API}/offices.php?city=${encodeURIComponent(city)}`)
};

// ============================================================
// BOOKINGS
// ============================================================
const BookingsAPI = {
    uploadLicense: (file) => {
        const fd = new FormData();
        fd.append('license', file);
        const uid   = getSessionUserId();
        const email = getSessionEmail();
        const headers = {};
        if (uid)   headers['X-Session-Token'] = uid;
        if (email) headers['X-User-Email']    = email;
        return fetch(`${API}/upload_license.php`, {
            method: 'POST',
            credentials: 'include',
            headers,
            body: fd
        })
        .then(r => r.json())
        .then(json => {
            if (!json.success) throw new Error(json.error || 'License upload failed');
            return json.data;
        });
    },

    create: (data) =>
        apiFetch(`${API}/bookings.php?action=create`, {
            method: 'POST',
            body: JSON.stringify(data)
        }),

    list: () => apiFetch(`${API}/bookings.php?action=list`),

    cancel: (id) =>
        apiFetch(`${API}/bookings.php?action=cancel&id=${id}`, { method: 'POST' })
};
