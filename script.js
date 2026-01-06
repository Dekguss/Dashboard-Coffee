// Konfigurasi Link Cognos Anda
const dashboardLinks = {
    EXECUTIVE: "https://ap1.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.public_folders%2FFP%2BBI%2FFinal%2BProject&closeWindowOnLastView=true&ui_appbar=false&ui_navbar=false&shareMode=embedded&action=view&mode=dashboard&subView=model0000019b7358773d_00000004&nav_filter=true",
    BUNDLE: "https://ap1.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.public_folders%2FFP%2BBI%2FFinal%2BProject&closeWindowOnLastView=true&ui_appbar=false&ui_navbar=false&shareMode=embedded&action=view&mode=dashboard&subView=model0000019b79ebc857_00000000&nav_filter=true",
    OPS: "https://ap1.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.public_folders%2FFP%2BBI%2FFinal%2BProject&closeWindowOnLastView=true&ui_appbar=false&ui_navbar=false&shareMode=embedded&action=view&mode=dashboard&subView=model0000019b7a26d71f_00000000&nav_filter=true"
};

// Page titles for each dashboard type
const pageTitles = {
    EXECUTIVE: "Executive Summary",
    BUNDLE: "Bundle Strategy",
    OPS: "Operational"
};

function changeDashboard(type) {
    const iframe = document.getElementById('cognosFrame');
    const title = document.getElementById('page-title');
    const menuItems = document.querySelectorAll('.menu li');

    // Update page title
    if (pageTitles[type]) {
        title.innerText = pageTitles[type];
    }

    // Update iframe source with a small delay for smoother transition
    if (dashboardLinks[type]) {
        iframe.style.opacity = '0';
        setTimeout(() => {
            iframe.src = dashboardLinks[type];
            iframe.onload = function() {
                iframe.style.opacity = '1';
            };
        }, 200);
    }

    // Update active menu item
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate the clicked menu item
    const activeItem = Array.from(menuItems).find(item => 
        item.textContent.trim() === pageTitles[type]
    );
    
    if (activeItem) {
        activeItem.classList.add('active');
    }
}

// Initialize the dashboard when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set default dashboard
    changeDashboard('EXECUTIVE');
});