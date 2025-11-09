// --- Get DOM Elements ---
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalBackdrop = document.getElementById('modal-backdrop');

// --- Functions ---

/**
 * Opens the modal and adds a class to the body to prevent scrolling.
 */
function openModal() {
    modalBackdrop.classList.add('show');
    document.body.classList.add('modal-open'); // Lock background scroll
}

/**
 * Closes the modal and removes the class from the body to re-enable scrolling.
 */
function closeModal() {
    modalBackdrop.classList.remove('show');
    document.body.classList.remove('modal-open'); // Unlock background scroll
}


// --- Event Listeners ---

// 1. Open modal on button click.
openModalBtn.addEventListener('click', openModal);

// 2. Close modal on 'X' button click.
closeModalBtn.addEventListener('click', closeModal);

// 3. Close modal when clicking on the backdrop (outside the content).
modalBackdrop.addEventListener('click', (event) => {
    // Only close if the direct target of the click is the backdrop itself.
    if (event.target === modalBackdrop) {
        closeModal();
    }
});

// 4. Close modal when the 'Escape' key is pressed.
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop.classList.contains('show')) {
        closeModal();
    }
});