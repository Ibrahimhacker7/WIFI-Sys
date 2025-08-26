// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');

    const mainContent = document.getElementById('main-content');
    if (sidebar.classList.contains('open')) {
        mainContent.style.marginRight = '280px';
    } else {
        mainContent.style.marginRight = '0';
    }
}

// Toggle Submenu
function toggleSubmenu(id) {
    const submenu = document.getElementById(id);
    submenu.classList.toggle('open');
}

// Close Sidebar when clicking outside
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.querySelector('.menu-toggle');

    if (!sidebar.contains(event.target) && !menuToggle.contains(event.target) && sidebar.classList.contains('open')) {
        toggleSidebar();
    }
});