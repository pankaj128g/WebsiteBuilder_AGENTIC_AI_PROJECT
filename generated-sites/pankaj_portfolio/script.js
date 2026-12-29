// Pankaj Gorle - Portfolio Frontend Scripts

document.addEventListener('DOMContentLoaded', function () {
    // Highlight active section when clicking links
    const btn = document.querySelector('.btn');
    if (btn) {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById('work').classList.add('active');
            btn.textContent = 'View All';
        });
    }

    // Optional: smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple mobile touch button for project list cards
    const cards = document.querySelectorAll('.card');
    let lastTouch = 0;
    document.addEventListener('touchstart', function (e) {
        const card = e.changedTouches[0].target?.closest('.card');
        if (!card || performance.now() - lastTouch < 500) return;
        lastTouch = performance.now();
        card.style.transform = 'rotate(5deg)';
        setTimeout(() => { card.style.transform = ''; }, 300);
    });
});