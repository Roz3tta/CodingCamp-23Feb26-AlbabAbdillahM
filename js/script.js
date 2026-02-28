const form = document.getElementById('contactForm');
const modal = document.getElementById('successModal');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModal');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(form);

    console.log('--- Form Data ---');
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }
    console.log('--- End ---');

    // Tampilkan modal
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Animasi masuk
    setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 100);

    form.reset();
});

// Tutup modal
closeModalBtn.addEventListener('click', function() {

    // Animasi keluar
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');

    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');

        // Scroll ke atas setelah modal ditutup
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    }, 300);
});