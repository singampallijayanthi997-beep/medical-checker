// Initialize Icons
lucide.createIcons();

function switchView(viewName) {
    // Update active nav state
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    console.log("Navigating to:", viewName);
    // Add logic here to switch content dynamically
}