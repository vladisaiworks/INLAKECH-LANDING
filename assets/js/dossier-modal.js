/**
 * DOSSIER MODAL - Clean Implementation
 * Single responsibility, single state, clean layering
 */

const DossierModal = (function () {
    'use strict';

    // ========================================
    // SINGLE SOURCE OF TRUTH
    // ========================================
    let isOpen = false;

    // DOM references (cached on init)
    let modal = null;
    let backdrop = null;
    let modalBox = null;
    let closeBtn = null;
    let form = null;
    let formState = null;
    let successState = null;

    // ========================================
    // INITIALIZATION
    // ========================================
    function init() {
        modal = document.getElementById('dossier-modal');
        if (!modal) return;

        backdrop = modal.querySelector('.modal-backdrop');
        modalBox = modal.querySelector('.modal-box');
        closeBtn = modal.querySelector('.modal-close');
        form = document.getElementById('dossier-form');
        formState = document.getElementById('modal-form-state');
        successState = document.getElementById('modal-success-state');

        // Event listeners
        if (backdrop) backdrop.addEventListener('click', close);
        if (closeBtn) closeBtn.addEventListener('click', close);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen) close();
        });

        if (form) {
            form.addEventListener('submit', handleSubmit);
        }
    }

    // ========================================
    // OPEN MODAL
    // ========================================
    function open() {
        if (isOpen) return;
        isOpen = true;

        // Reset to form state
        if (formState) formState.style.display = 'block';
        if (successState) successState.style.display = 'none';
        if (form) form.reset();

        // Show modal (single action controls everything)
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');

        // Lock scroll
        // Lock scroll (Using Global Manager if active)
        if (window.ModalManager) window.ModalManager.lock();
        else {
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.paddingRight = scrollbarWidth + 'px';
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        }
    }

    // ========================================
    // CLOSE MODAL
    // ========================================
    function close() {
        if (!isOpen) return;
        isOpen = false;

        // Hide modal
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');

        // Restore scroll
        // Restore scroll
        if (window.ModalManager) window.ModalManager.unlock();
        else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            document.body.style.paddingRight = '';
        }
    }

    // ========================================
    // FORM SUBMISSION
    // ========================================
    function handleSubmit(e) {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        // Simulate submission
        setTimeout(function () {
            formState.style.display = 'none';
            successState.style.display = 'block';
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1000);
    }

    // ========================================
    // AUTO-INITIALIZE
    // ========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ========================================
    // PUBLIC API
    // ========================================
    return {
        open: open,
        close: close,
        isOpen: function () { return isOpen; }
    };
})();
