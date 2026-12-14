document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // 2. Highlight Active Menu on Scroll
    const sections = document.querySelectorAll('section[id], footer[id]');

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // 3. Promotion 10% Discount Calculator (for 2 people)
    const calcPackageSelect = document.getElementById('calcPackage');
    const calcResultBox = document.getElementById('calcResult');

    function calculatePromo() {
        const pricePerPerson = Number(calcPackageSelect.value);
        const totalNormal = pricePerPerson * 2;
        const discountedTotal = Math.round(totalNormal * 0.9);

        calcResultBox.innerHTML = `ราคาปกติ ${totalNormal.toLocaleString()} บาท ➔ <strong>เหลือเพียง ${discountedTotal.toLocaleString()} บาท</strong>`;
    }

    if (calcPackageSelect) {
        calcPackageSelect.addEventListener('change', calculatePromo);
        calculatePromo();
    }

    // 4. Booking / Contact Modal Control
    const bookingModal = document.getElementById('bookingModal');
    const openBookingBtns = document.querySelectorAll('.open-booking-btn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const doneModalBtn = document.getElementById('doneModalBtn');
    const bookingForm = document.getElementById('bookingForm');
    const formSuccess = document.getElementById('formSuccess');
    const selectedPackageInput = document.getElementById('selectedPackage');
    const travelDateInput = document.getElementById('travelDate');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    if (travelDateInput) {
        travelDateInput.setAttribute('min', today);
    }

    function openModal(packageName) {
        bookingForm.style.display = 'block';
        formSuccess.style.display = 'none';
        selectedPackageInput.value = packageName || 'One Day Island Trip (899 บาท/คน)';
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pkg = btn.getAttribute('data-package');
            openModal(pkg);
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    doneModalBtn.addEventListener('click', closeModal);

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeModal();
        }
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        bookingForm.style.display = 'none';
        formSuccess.style.display = 'block';
        bookingForm.reset();
    });
});