import './style.css'

import './sidebar.js';
// ========================================
// DAY 10 - Mobile Sidebar
// ========================================

const sidebar = document.querySelector('#sidebar');
const overlay = document.querySelector('#sidebar-overlay');

const openSidebarButton =
    document.querySelector('#open-sidebar');

const closeSidebarButton =
    document.querySelector('#close-sidebar');


if (sidebar && overlay && openSidebarButton && closeSidebarButton) {

    const desktopQuery =
        window.matchMedia('(min-width: 1024px)');


    function openSidebar() {

        sidebar.classList.remove('hidden');
        sidebar.classList.add('flex');

        overlay.classList.remove('hidden');

        openSidebarButton.setAttribute('aria-expanded', 'true');

        document.body.classList.add('overflow-hidden');

        closeSidebarButton.focus();

    }


    function closeSidebar(restoreFocus = true) {

        sidebar.classList.add('hidden');
        sidebar.classList.remove('flex');

        overlay.classList.add('hidden');

        openSidebarButton.setAttribute('aria-expanded', 'false');

        document.body.classList.remove('overflow-hidden');

        if (restoreFocus && !desktopQuery.matches) {

            openSidebarButton.focus();

        }

    }


    openSidebarButton.addEventListener('click', openSidebar);

    closeSidebarButton.addEventListener('click', () => {
        closeSidebar();
    });

    overlay.addEventListener('click', () => {
        closeSidebar();
    });


    // Close sidebar using Escape

    document.addEventListener('keydown', (event) => {

        if (
            event.key === 'Escape' &&
            openSidebarButton.getAttribute('aria-expanded') === 'true'
        ) {

            closeSidebar();

        }

    });


    // Reset sidebar state when changing screen size

    desktopQuery.addEventListener('change', () => {

        closeSidebar(false);

    });


    // ========================================
    // Active Navigation Link
    // ========================================

    const sidebarLinks =
        document.querySelectorAll('.sidebar-link');


    sidebarLinks.forEach((link) => {

        link.addEventListener('click', () => {

            sidebarLinks.forEach((item) => {

                item.classList.remove(
                    'bg-violet-dark',
                    'text-peach',
                    'font-semibold'
                );

                item.classList.add('text-secondary');

                item.removeAttribute('aria-current');

            });


            link.classList.remove('text-secondary');

            link.classList.add(
                'bg-violet-dark',
                'text-peach',
                'font-semibold'
            );

            link.setAttribute('aria-current', 'location');


            if (!desktopQuery.matches) {

                closeSidebar();

            }

        });

    });

}

// ========================================
// DAY 10 - Authentication Form States
// ========================================

const authForm = document.querySelector('.auth-form');


if (authForm) {

    const inputs =
        authForm.querySelectorAll('input[required]');

    const submitButton =
        authForm.querySelector('button[type="submit"]');

    const formMessage =
        authForm.querySelector('.form-message');


    // Show validation error

    function showError(input, message) {

        input.setAttribute('aria-invalid', 'true');

        const errorElement =
            document.getElementById(`${input.id}-error`);

        if (errorElement) {

            errorElement.textContent = message;

            errorElement.classList.remove('hidden');

        }

    }


    // Clear validation error

    function clearError(input) {

        input.removeAttribute('aria-invalid');

        const errorElement =
            document.getElementById(`${input.id}-error`);

        if (errorElement) {

            errorElement.textContent = '';

            errorElement.classList.add('hidden');

        }

    }


    // Validate individual field

    function validateInput(input) {

        clearError(input);


        // Required checkbox

        if (input.type === 'checkbox') {

            if (!input.checked) {

                showError(input, 'You must accept the terms.');

                return false;

            }

            return true;

        }


        // Empty field

        if (input.value.trim() === '') {

            showError(input, 'This field is required.');

            return false;

        }


        // Invalid email

        if (input.type === 'email' && input.validity.typeMismatch) {

            showError(input, 'Please enter a valid email address.');

            return false;

        }


        // Password length

        if (input.id === 'password' && input.value.length < 8) {

            showError(
                input,
                'Password must contain at least 8 characters.'
            );

            return false;

        }


        // Confirm password

        if (input.id === 'confirm-password') {

            const password = document.querySelector('#password');

            if (input.value !== password.value) {

                showError(input, 'Passwords do not match.');

                return false;

            }

        }

        return true;

    }


    // Validate when leaving a field

    inputs.forEach((input) => {

        input.addEventListener('blur', () => {

            validateInput(input);

        });


        input.addEventListener('input', () => {

            if (input.getAttribute('aria-invalid') === 'true') {

                validateInput(input);

            }

            if (input.id === 'password') {

                const confirmPassword =
                    document.querySelector('#confirm-password');

                if (confirmPassword && confirmPassword.value) {

                    validateInput(confirmPassword);

                }

            }

        });

    });


    // Submit form

    authForm.addEventListener('submit', (event) => {

        event.preventDefault();

        formMessage.classList.add('hidden');

        let isValid = true;

        let firstInvalidInput = null;


        inputs.forEach((input) => {

            if (!validateInput(input)) {

                isValid = false;

                if (!firstInvalidInput) {

                    firstInvalidInput = input;

                }

            }

        });


        // Stop submission if there are errors

        if (!isValid) {

            firstInvalidInput.focus();

            return;

        }


        // Loading and disabled states

        const originalText = submitButton.textContent.trim();

        submitButton.disabled = true;

        submitButton.textContent = 'Please wait...';

        authForm.setAttribute('aria-busy', 'true');


        // Simulate a frontend request

        setTimeout(() => {

            submitButton.disabled = false;

            submitButton.textContent = originalText;

            authForm.removeAttribute('aria-busy');

            formMessage.textContent =
                'Demo successful! Opening your workspace...';

            formMessage.classList.remove('hidden');


            setTimeout(() => {

                window.location.href = './dashboard.html';

            }, 800);

        }, 1200);

    });

}


// ========================================
// DAY 11 - Settings Form
// ========================================

const settingsForm = document.querySelector('#settings-form');

if (settingsForm) {

    const settingsMessage =
        document.querySelector('#settings-message');

    const settingsButton =
        settingsForm.querySelector('button[type="submit"]');

    settingsForm.addEventListener('submit', (event) => {

        event.preventDefault();

        settingsButton.disabled = true;

        settingsButton.textContent = 'Saving...';

        settingsMessage.classList.add('hidden');

        settingsForm.setAttribute('aria-busy', 'true');

        setTimeout(() => {

            settingsButton.disabled = false;

            settingsButton.textContent = 'Save changes';

            settingsForm.removeAttribute('aria-busy');

            settingsMessage.textContent =
                'Demo settings updated. Changes are not stored.';

            settingsMessage.classList.remove('hidden');

        }, 800);

    });

}