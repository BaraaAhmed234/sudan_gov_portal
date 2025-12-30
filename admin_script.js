// Admin Credentials (Mock)
const admins = [
    { username: 'admin1', password: '123', name: 'المدير العام' },
    { username: 'admin2', password: '123', name: 'مشرف النظام' },
    { username: 'admin3', password: '123', name: 'مسؤول الدعم' }
];

let currentAdmin = JSON.parse(localStorage.getItem('currentAdmin')) || null;

document.addEventListener('DOMContentLoaded', function () {
    if (currentAdmin) {
        showAdminDashboard();
    } else {
        showAdminLoginOverlay();
    }
});

function showAdminLoginOverlay() {
    document.getElementById('adminLoginOverlay').classList.add('active');
    document.getElementById('adminLayout').classList.add('hidden');
    document.body.classList.add('login-active');
}

function handleAdminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    if (username.trim() && password.trim()) {
        // Allow any login
        currentAdmin = { username: username, name: 'Admin User', role: 'admin' };
        localStorage.setItem('currentAdmin', JSON.stringify(currentAdmin));
        showAdminDashboard();
    } else {
        alert('الرجاء إدخال اسم المستخدم وكلمة المرور');
    }
}

function showAdminDashboard() {
    document.getElementById('adminLoginOverlay').classList.remove('active');
    document.getElementById('adminLayout').classList.remove('hidden');
    document.body.classList.remove('login-active');
    document.getElementById('adminNameDisplay').textContent = currentAdmin.name;

    loadDashboardData();

    // Refresh stats every 30 seconds
    setInterval(updateStats, 30000);
}

function logout() {
    currentAdmin = null;
    localStorage.removeItem('currentAdmin');
    showAdminLoginOverlay();
}

function loadDashboardData() {
    renderUsersTable();
    renderRequestsTable();
    updateStats();
}

function renderUsersTable() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const tableBody = document.getElementById('usersTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    users.forEach(user => {
        const row = `
            <tr>
                <td>${user.national_id}</td>
                <td>${user.full_name}</td>
                <td>${user.phone}</td>
                <td>${user.address || '-'}</td>
                <td>
                    <button class="action-btn compact" onclick="viewUser(${user.id})">عرض</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function renderRequestsTable() {
    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    const tableBody = document.getElementById('applicationsTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    requests.forEach(req => {
        let statusBadge = '';
        if (req.status === 'pending') statusBadge = '<span class="status-badge status-pending">قيد المعالجة</span>';
        else if (req.status === 'approved') statusBadge = '<span class="status-badge status-approved">مقبول</span>';
        else if (req.status === 'rejected') statusBadge = '<span class="status-badge status-rejected">مرفوض</span>';

        const row = `
            <tr>
                <td>${req.id}</td>
                <td>${req.userName}</td>
                <td>${req.serviceName}</td>
                <td>${req.date}</td>
                <td>${statusBadge}</td>
                <td>
                    ${req.status === 'pending' ? `
                    <button class="action-btn compact" style="background: #4CAF50;" onclick="updateRequestStatus('${req.id}', 'approved')">قبول</button>
                    <button class="action-btn compact" style="background: #f44336;" onclick="updateRequestStatus('${req.id}', 'rejected')">رفض</button>
                    ` : '-'}
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function updateRequestStatus(requestId, status) {
    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    const index = requests.findIndex(r => r.id === requestId);

    if (index !== -1) {
        requests[index].status = status;
        localStorage.setItem('requests', JSON.stringify(requests));
        renderRequestsTable();
        updateStats();
        alert(`تم ${status === 'approved' ? 'قبول' : 'رفض'} الطلب بنجاح`);
    }
}

function updateStats() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const requests = JSON.parse(localStorage.getItem('requests')) || [];

    const totalUsers = users.length;
    const totalRequests = requests.length;
    const pendingRequests = requests.filter(r => r.status === 'pending').length;

    // Update DOM elements if they exist
    // Note: You need to ensure these IDs exist in your HTML or update this to match
    // For now, I'll assume generic selectors or IDs based on the previous HTML view

    // Example: Update stats cards
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 3) {
        statNumbers[0].textContent = totalUsers; // Users
        statNumbers[1].textContent = pendingRequests; // New/Pending Requests
        statNumbers[2].textContent = totalRequests; // Total Requests
    }
}

// Section Navigation
function showSection(sectionId, linkElement) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    // Show target section
    const target = document.getElementById(sectionId + 'Section');
    if (target) target.classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    if (linkElement) linkElement.classList.add('active');

    // Refresh data
    loadDashboardData();
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}
