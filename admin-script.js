document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Toggle
    const sidebar = document.getElementById('sidebar');
    const openBtn = document.getElementById('sidebar-toggle');
    const closeBtn = document.getElementById('sidebar-close');

    openBtn.onclick = () => sidebar.classList.add('active');
    closeBtn.onclick = () => sidebar.classList.remove('active');

    // 2. Sub-menu Toggle
    window.toggleSubMenu = (id) => {
        const subMenu = document.getElementById(id);
        subMenu.classList.toggle('show');
        const arrow = subMenu.previousElementSibling.querySelector('.arrow');
        if(subMenu.classList.contains('show')) {
            arrow.style.transform = 'rotate(180deg)';
        } else {
            arrow.style.transform = 'rotate(0deg)';
        }
    };

    // 3. Countdown System
    const target = new Date("March 22, 2026 00:00:00").getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const gap = target - now;

        if (gap > 0) {
            const d = Math.floor(gap / (1000 * 60 * 60 * 24));
            const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((gap % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = d;
            document.getElementById('hours').innerText = h;
            document.getElementById('minutes').innerText = m;
            document.getElementById('seconds').innerText = s;
        }
    };

    setInterval(updateTimer, 1000);
    updateTimer();
});


(function persistentTimer() {
    const COUNTDOWN_TIME = 10 * 60; // ตั้งค่าเวลาที่ต้องการ (หน่วยเป็นวินาที) เช่น 10 นาที
    const timerDisplay = document.getElementById('timer-display'); // เปลี่ยน ID ให้ตรงกับของพี่นะครับ
    
    function startTimer() {
        let startTime = localStorage.getItem('timer-start-time');
        const now = Math.floor(Date.now() / 1000);

        if (!startTime) {
            // ถ้ายังไม่เคยบันทึก ให้บันทึกเวลาปัจจุบันเป็นจุดเริ่มต้น
            startTime = now;
            localStorage.setItem('timer-start-time', startTime);
        }

        const update = () => {
            const currentTime = Math.floor(Date.now() / 1000);
            const elapsed = currentTime - parseInt(startTime);
            const remaining = COUNTDOWN_TIME - elapsed;

            if (remaining <= 0) {
                if (timerDisplay) timerDisplay.innerText = "00:00";
                localStorage.removeItem('timer-start-time'); // จบเวลาแล้วลบค่าทิ้ง
                clearInterval(timerInterval);
                return;
            }

            // คำนวณ นาที : วินาที
            const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
            const secs = (remaining % 60).toString().padStart(2, '0');
            
            if (timerDisplay) {
                timerDisplay.innerText = `${mins}:${secs}`;
            }
        };

        const timerInterval = setInterval(update, 1000);
        update(); // รันทันทีไม่ต้องรอ 1 วิ
    }

    // เริ่มทำงานเมื่อโหลดหน้า
    startTimer();
})();