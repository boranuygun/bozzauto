// Simple mobile menu toggle & Backdrop logic
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const sideNav = document.getElementById('sideNav');
const menuBackdrop = document.getElementById('menuBackdrop');

function openMobileMenu() {
    // Menüyü aç
    sideNav.classList.remove('-translate-x-full');
    
    // Arka planı göster
    menuBackdrop.classList.remove('hidden');
    // Animasyonun çalışması için çok kısa bir gecikme ekliyoruz
    setTimeout(() => {
        menuBackdrop.classList.remove('opacity-0');
    }, 10);
    
    // Menü açıkken arka plandaki sayfanın kaymasını (scroll) engelle
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    // Menüyü kapat
    sideNav.classList.add('-translate-x-full');
    
    // Arka planı gizle (animasyonla)
    menuBackdrop.classList.add('opacity-0');
    setTimeout(() => {
        menuBackdrop.classList.add('hidden');
    }, 300); // 300ms transition süresi
    
    // Kaydırma kilidini kaldır
    document.body.style.overflow = '';
}

// Event Listeners
mobileMenuBtn.addEventListener('click', openMobileMenu);
closeMenuBtn.addEventListener('click', closeMobileMenu);
menuBackdrop.addEventListener('click', closeMobileMenu); // Siyah alana tıklanınca kapanması için

// Escape tuşu ile menüyü kapatma
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
});

// Menü içindeki herhangi bir linke tıklanınca menüyü kapat
document.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', closeMobileMenu);
});

// Navbar blur effect on scroll
const topNav = document.getElementById('topNav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        topNav.classList.add('shadow-lg', 'border-b', 'border-outline-variant/20');
        topNav.classList.remove('py-4');
        topNav.classList.add('py-2');
    } else {
        topNav.classList.remove('shadow-lg', 'border-b', 'border-outline-variant/20');
        topNav.classList.add('py-4');
        topNav.classList.remove('py-2');
    }
});

// Toast notifications
function showToast(message, icon) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span class="material-symbols-outlined">' + (icon || 'check_circle') + '</span><span>' + message + '</span>';
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Smooth-scroll helper that accounts for the fixed navbar height
function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const navHeight = topNav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 8;
    window.scrollTo({ top, behavior: 'smooth' });
}

// Wire every [data-scroll-to] button/link to smooth-scroll
document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = el.getAttribute('data-scroll-to');
        scrollToId(targetId);
    });
});

// "Scroll to top" links (logo)
document.querySelectorAll('[data-scroll-to-top]').forEach((el) => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Footer social icons 
document.querySelectorAll('[data-social]').forEach((el) => {
    el.addEventListener('click', () => {
        showToast('Bozz Auto ' + el.getAttribute('data-social') + ' yönlendiriliyor…', 'open_in_new');
    });
});