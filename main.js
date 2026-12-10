<script>
    (function () {
        let lastFocused = null;
    let activeModal = null;

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocused = document.activeElement;
    activeModal = modal;
    modal.classList.remove('hidden');
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
      }

    function closeModal() {
        if (!activeModal) return;
    activeModal.classList.add('hidden');
    activeModal = null;
    if (lastFocused) lastFocused.focus();
      }


      document.querySelectorAll('[data-open-contact]').forEach((btn) => {
        btn.addEventListener('click', () => openModal('contact-modal'));
      });

      document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', closeModal);
      });

      ['contact-modal'].forEach((id) => {
        const modal = document.getElementById(id);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && activeModal) closeModal();
      });
    })();

</script>