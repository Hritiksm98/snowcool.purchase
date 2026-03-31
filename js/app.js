/**
 * Snowcool Company - Procurement Management System Logic
 */

// Simulated database
const db = {
    getRequests: () => JSON.parse(localStorage.getItem('sc_requests') || '[]'),
    saveRequests: (requests) => localStorage.setItem('sc_requests', JSON.stringify(requests)),
    
    addRequest: (request) => {
        const requests = db.getRequests();
        requests.push({
            id: Date.now(),
            ...request,
            status: 'Pending',
            createdAt: new Date().toISOString()
        });
        db.saveRequests(requests);
    },
    
    updateStatus: (id, status) => {
        const requests = db.getRequests();
        const index = requests.findIndex(r => r.id === id);
        if (index !== -1) {
            requests[index].status = status;
            requests[index].updatedAt = new Date().toISOString();
            db.saveRequests(requests);
        }
    }
};

// Application State
let currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    if (currentUser) {
        showDashboard();
    } else {
        showSection('login-section');
    }
    
    // Listen for storage changes (to simulate real-time updates in multi-tab testing)
    window.addEventListener('storage', (e) => {
        if (e.key === 'sc_requests' && currentUser) {
            renderDashboard();
        }
    });
}

// Authentication Logic
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Mock auth
        if (email === 'owner@snowcool.com' && password === 'owner123') {
            login(email, 'Owner');
        } else if (email === 'emp@snowcool.com' && password === 'emp123') {
            login(email, 'Employee');
        } else {
            showToast('Invalid credentials (check demo hints)', 'error');
        }
    });
}

function login(email, role) {
    currentUser = { email, role };
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    showDashboard();
    showToast(`Welcome back, ${role}!`);
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    showSection('login-section');
    document.getElementById('user-profile-nav').style.display = 'none';
}

// UI Controllers
function showDashboard() {
    document.getElementById('user-profile-nav').style.display = 'flex';
    document.getElementById('user-email').textContent = currentUser.email;
    document.getElementById('user-role-badge').textContent = currentUser.role;
    
    if (currentUser.role === 'Owner') {
        showSection('owner-dashboard');
    } else {
        showSection('employee-dashboard');
    }
    renderDashboard();
}

function showSection(id) {
    const sections = document.querySelectorAll('section');
    sections.forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function renderDashboard() {
    if (!currentUser) return;
    
    const requests = db.getRequests();
    
    if (currentUser.role === 'Employee') {
        renderEmployeeDashboard(requests);
    } else {
        renderOwnerDashboard(requests);
    }
}

// Employee Logic
function renderEmployeeDashboard(requests) {
    const userRequests = requests.filter(r => r.email === currentUser.email)
                                 .sort((a,b) => b.id - a.id);
    
    const tableBody = document.getElementById('emp-table-body');
    
    // Update Stats
    document.getElementById('emp-total-requests').textContent = userRequests.length;
    document.getElementById('emp-pending-requests').textContent = userRequests.filter(r => r.status === 'Pending').length;
    document.getElementById('emp-approved-requests').textContent = userRequests.filter(r => r.status === 'Approved').length;

    if (userRequests.length === 0) {
        tableBody.innerHTML = '<div class="empty-state">No requests found. Start by adding one!</div>';
        return;
    }

    tableBody.innerHTML = userRequests.map(r => `
        <div class="table-row">
            <div class="col-item">${r.itemName}</div>
            <div class="col-qty">${r.qty}</div>
            <div class="col-reason">${r.reason}</div>
            <div class="col-status">
                <span class="status-label status-${r.status.toLowerCase()}">${r.status}</span>
            </div>
        </div>
    `).join('');
}

// Request Form Logic
const requestForm = document.getElementById('request-form');
if (requestForm) {
    requestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const itemName = document.getElementById('item-name').value;
        const qty = document.getElementById('item-qty').value;
        const reason = document.getElementById('item-reason').value;

        db.addRequest({
            email: currentUser.email,
            itemName,
            qty,
            reason
        });

        closeModal('request-modal');
        requestForm.reset();
        renderDashboard();
        showToast('Request submitted successfully!');
    });
}

// Owner Logic
function renderOwnerDashboard(requests) {
    const pendingRequests = requests.filter(r => r.status === 'Pending')
                                    .sort((a,b) => b.id - a.id);
    
    // Update Stats
    document.getElementById('owner-pending-badge').textContent = pendingRequests.length;
    document.getElementById('owner-approved-requests').textContent = requests.filter(r => r.status === 'Approved').length;
    document.getElementById('owner-rejected-requests').textContent = requests.filter(r => r.status === 'Rejected').length;

    const tableBody = document.getElementById('owner-table-body');

    if (pendingRequests.length === 0) {
        tableBody.innerHTML = '<div class="empty-state">No pending requests to review. All caught up!</div>';
        return;
    }

    tableBody.innerHTML = pendingRequests.map(r => `
        <div class="table-row">
            <div class="col-employee">${r.email}</div>
            <div class="col-item">
                <div style="font-weight: 600; color: white;">${r.itemName}</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem;">${r.reason}</div>
            </div>
            <div class="col-qty">${r.qty}</div>
            <div class="col-actions action-buttons">
                <button class="btn btn-small btn-approve" onclick="handleAction(${r.id}, 'Approved')">Approve</button>
                <button class="btn btn-small btn-reject" onclick="handleAction(${r.id}, 'Rejected')">Reject</button>
            </div>
        </div>
    `).join('');
}

function handleAction(id, status) {
    db.updateStatus(id, status);
    renderDashboard();
    showToast(`Request ${status}!`);
}

// Utils
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.borderColor = type === 'success' ? 'var(--success)' : 'var(--error)';
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}
