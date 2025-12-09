document.addEventListener('DOMContentLoaded', () => {
    const modelGrid = document.getElementById('model-grid');
    const modal = document.getElementById('model-modal');
    const modalContent = document.getElementById('modal-content');
    const backToTopButton = document.getElementById('back-to-top');

    // Modal functionality
    modelGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.model-card');
        if (card) {
            openModal(card.dataset);
        }
    });

    function openModal(data) {
        modalContent.innerHTML = `
            <button id="close-modal" class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div class="grid md:grid-cols-2 gap-0">
                <div class="p-8 flex flex-col justify-center">
                    <span class="bg-kihlstroms-red text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-3">I Lager</span>
                    <h2 class="text-3xl font-extrabold text-gray-900">${data.title}</h2>
                    <p class="text-gray-600 mt-1">${data.specs}</p>
                    <div class="bg-gray-200 p-6 rounded-lg my-6">
                        <p class="text-sm text-gray-600">Kampanjpris (exkl. moms)</p>
                        <p class="text-4xl font-extrabold text-kihlstroms-red">${data.price}</p>
                        <p class="text-gray-700 font-semibold mt-1">Leasing från ${data.leasing}</p>
                    </div>
                    <h4 class="font-bold text-lg text-gray-900">Nyckelspecifikationer</h4>
                    <ul class="mt-3 space-y-2">
                        ${data.features.split(',').map(feature => `
                            <li class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                                <span>${feature.trim()}</span>
                            </li>
                        `).join('')}
                    </ul>
                    <button class="bg-kihlstroms-red text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-red-700 transition-colors text-lg mt-8 w-full">Begär Offert & Säkra Ditt Pris</button>
                </div>
                <div class="hidden md:block">
                    <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover rounded-r-2xl">
                </div>
            </div>
        `;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
        }, 50);

        document.getElementById('close-modal').addEventListener('click', closeModal);
    }

    function closeModal() {
        modalContent.classList.add('scale-95', 'opacity-0');
        document.body.style.overflow = '';
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Back to top functionality
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('hidden');
        } else {
            backToTopButton.classList.add('hidden');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});