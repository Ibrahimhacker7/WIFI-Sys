// Page navigation
function navigateTo(page) {
    // Load page content
    fetch(`pages/${page}.html`)
        .then(response => response.text())
        .then(html => {
            document.getElementById('page-content').innerHTML = html;
            
            // Close sidebar on mobile after navigation
            if (window.innerWidth < 768) {
                const sidebar = document.getElementById('sidebar');
                if (sidebar.classList.contains('open')) {
                    toggleSidebar();
                }
            }
        })
        .catch(error => {
            console.error('Error loading page:', error);
            document.getElementById('page-content').innerHTML = `
                <div class="page active">
                    <h2 class="page-title">خطأ في تحميل الصفحة</h2>
                    <p>حدث خطأ أثناء تحميل الصفحة المطلوبة</p>
                </div>
            `;
        });
}

// Load dashboard by default when page loads
document.addEventListener('DOMContentLoaded', function() {
    navigateTo('dashboard');
});