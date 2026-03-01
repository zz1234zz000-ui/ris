document.addEventListener('DOMContentLoaded', () => {
    // --- 1. จัดการเมนูคอม (Dropdown) ---
    const userBtn = document.getElementById('dt-user-btn');
    const dropdown = document.getElementById('dt-dropdown');

    if (userBtn && dropdown) {
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });
    }

    // คลิกพื้นที่อื่นเพื่อปิด Dropdown
    window.addEventListener('click', () => {
        if (dropdown) dropdown.classList.remove('show');
    });

    // --- 2. จัดการเมนูมือถือ (Sidebar) ---
    const mWrapper = document.getElementById('m-wrapper');
    const mOpenBtn = document.getElementById('m-open-btn');
    const mCloseBtn = document.getElementById('m-close');
    const mOverlay = document.getElementById('m-overlay');

    if (mOpenBtn) {
        mOpenBtn.addEventListener('click', () => mWrapper.classList.add('active'));
    }

    if (mCloseBtn) {
        mCloseBtn.addEventListener('click', () => mWrapper.classList.remove('active'));
    }

    if (mOverlay) {
        mOverlay.addEventListener('click', () => mWrapper.classList.remove('active'));
    }

    // --- 3. ระบบเชื่อมหลังบ้าน (สีและชื่อเว็บ) ---
    function applyAdminSettings() {
        // ดึงชื่อเว็บ
        const name = localStorage.getItem('siteName') || "RIS STORE";
        const nameDisplay = document.getElementById('display-name');
        const titleTag = document.getElementById('site-title');
        
        if (nameDisplay) nameDisplay.innerText = name;
        if (titleTag) titleTag.innerText = name;

        // ดึงสีและแปลงค่าเพื่อใช้กับ CSS Variables
        const color = localStorage.getItem('mainColor') || "#FF0000";
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        
        document.documentElement.style.setProperty('--main-rgb', `${r}, ${g}, ${b}`);
    }

    applyAdminSettings();
});








