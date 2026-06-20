/**
 * Web Tech Empower - Custom JS logic
 * Clean DOM manipulation, sticky navigation, interactive testimonial slider,
 * and a secure dynamic contact consultation form modal.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navigation Header
    const header = document.querySelector('.navbar-wrapper');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('navbar-scrolled');
        } else {
            header.classList.remove('navbar-scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once at start to capture active position

    // 2. Active Nav Link Scrollspy & Mobile Navbar Collapse on Click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const bsCollapse = navbarCollapse ? bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;

    // Scroll active nav state
    const updateActiveNav = () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const hrefAttr = link.getAttribute('href');
            if (hrefAttr && hrefAttr.includes(currentSectionId) && currentSectionId !== '') {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // Close mobile navbar on nav-link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show') && bsCollapse) {
                bsCollapse.hide();
            }
        });
    });

    // 3. Testimonials Interactive Slider (Responsive behavior)
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dotButtons = document.querySelectorAll('.carousel-dots-wrapper .dot-btn');
    
    const showTestimonialSlide = (index) => {
        // Only trigger slider behavior if screen is medium/small (under 992px)
        if (window.innerWidth < 992) {
            testimonialCards.forEach((card, i) => {
                const parentCol = card.parentElement;
                if (parentCol) {
                    if (i === index) {
                        parentCol.style.display = 'block';
                    } else {
                        parentCol.style.display = 'none';
                    }
                }
            });
            dotButtons.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    };

    const handleResizeTestimonials = () => {
        if (window.innerWidth >= 992) {
            // Restore visibility of all testimonial columns on desktop
            testimonialCards.forEach(card => {
                const parentCol = card.parentElement;
                if (parentCol) parentCol.style.display = 'block';
            });
        } else {
            // Pick the first one as active on mobile by default
            showTestimonialSlide(0);
        }
    };

    // Attach click listeners to slider dots
    dotButtons.forEach((dot, idx) => {
        dot.addEventListener('click', () => showTestimonialSlide(idx));
    });

    window.addEventListener('resize', handleResizeTestimonials);
    handleResizeTestimonials(); // Initial check

    // 4. Secure Dynamic Consultation Form Modal (Prevents innerHTML/XSS)
    const ctaButtons = document.querySelectorAll('a[href="#contact"], .btn-primary-cta, .btn-hero-primary, .btn-why-cta, .btn-cta-danger');

    // Setup Modal Container Element
    const createModal = () => {
        // Modal Wrapper
        const modalDiv = document.createElement('div');
        modalDiv.className = 'modal fade';
        modalDiv.id = 'consultationModal';
        modalDiv.setAttribute('tabindex', '-1');
        modalDiv.setAttribute('aria-labelledby', 'consultationModalTitle');
        modalDiv.setAttribute('aria-hidden', 'true');

        // Modal Dialog
        const modalDialog = document.createElement('div');
        modalDialog.className = 'modal-dialog modal-dialog-centered';

        // Modal Content
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content border-0 shadow-lg';
        modalContent.style.borderRadius = '12px';

        // Modal Header
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header border-0 bg-light-gradient pb-0';
        modalHeader.style.borderTopLeftRadius = '12px';
        modalHeader.style.borderTopRightRadius = '12px';

        const modalTitle = document.createElement('h5');
        modalTitle.className = 'modal-title fw-bold text-blue-dark';
        modalTitle.id = 'consultationModalTitle';
        modalTitle.textContent = 'Request a Free Consultation';

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'btn-close shadow-none';
        closeBtn.setAttribute('data-bs-dismiss', 'modal');
        closeBtn.setAttribute('aria-label', 'Close');

        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(closeBtn);

        // Modal Body (Form)
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body p-4';

        const form = document.createElement('form');
        form.id = 'consultationForm';

        // Group: Name
        const nameGroup = document.createElement('div');
        nameGroup.className = 'mb-3';
        const nameLabel = document.createElement('label');
        nameLabel.setAttribute('for', 'clientName');
        nameLabel.className = 'form-label small fw-semibold text-muted';
        nameLabel.textContent = 'Full Name';
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.className = 'form-control shadow-none';
        nameInput.id = 'clientName';
        nameInput.required = true;
        nameInput.placeholder = 'Rajesh Sharma';
        nameInput.maxLength = 50;

        nameGroup.appendChild(nameLabel);
        nameGroup.appendChild(nameInput);

        // Group: Email
        const emailGroup = document.createElement('div');
        emailGroup.className = 'mb-3';
        const emailLabel = document.createElement('label');
        emailLabel.setAttribute('for', 'clientEmail');
        emailLabel.className = 'form-label small fw-semibold text-muted';
        emailLabel.textContent = 'Email Address';
        const emailInput = document.createElement('input');
        emailInput.type = 'email';
        emailInput.className = 'form-control shadow-none';
        emailInput.id = 'clientEmail';
        emailInput.required = true;
        emailInput.placeholder = 'rajesh@example.com';
        emailInput.maxLength = 60;

        emailGroup.appendChild(emailLabel);
        emailGroup.appendChild(emailInput);

        // Group: Services Dropdown
        const serviceGroup = document.createElement('div');
        serviceGroup.className = 'mb-3';
        const serviceLabel = document.createElement('label');
        serviceLabel.setAttribute('for', 'clientService');
        serviceLabel.className = 'form-label small fw-semibold text-muted';
        serviceLabel.textContent = 'Required Service';
        const serviceSelect = document.createElement('select');
        serviceSelect.className = 'form-select shadow-none';
        serviceSelect.id = 'clientService';

        const servicesArr = [
            'Web Development',
            'Mobile App Development',
            'Software Development',
            'Cloud Solutions',
            'Digital Marketing',
            'UI/UX Design'
        ];
        
        servicesArr.forEach(srv => {
            const opt = document.createElement('option');
            opt.value = srv;
            opt.textContent = srv;
            serviceSelect.appendChild(opt);
        });

        serviceGroup.appendChild(serviceLabel);
        serviceGroup.appendChild(serviceSelect);

        // Group: Message
        const msgGroup = document.createElement('div');
        msgGroup.className = 'mb-4';
        const msgLabel = document.createElement('label');
        msgLabel.setAttribute('for', 'clientMessage');
        msgLabel.className = 'form-label small fw-semibold text-muted';
        msgLabel.textContent = 'Message / Project Description';
        const msgArea = document.createElement('textarea');
        msgArea.className = 'form-control shadow-none';
        msgArea.id = 'clientMessage';
        msgArea.rows = 3;
        msgArea.required = true;
        msgArea.placeholder = 'Briefly describe your project requirements...';
        msgArea.maxLength = 500;

        msgGroup.appendChild(msgLabel);
        msgGroup.appendChild(msgArea);

        // Alert Area
        const alertBox = document.createElement('div');
        alertBox.id = 'formAlert';
        alertBox.className = 'alert d-none';
        alertBox.setAttribute('role', 'alert');

        // Submit Button
        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'btn w-100 fw-semibold text-white';
        submitBtn.style.backgroundColor = 'var(--color-primary)';
        submitBtn.textContent = 'Submit Request';

        form.appendChild(nameGroup);
        form.appendChild(emailGroup);
        form.appendChild(serviceGroup);
        form.appendChild(msgGroup);
        form.appendChild(alertBox);
        form.appendChild(submitBtn);
        modalBody.appendChild(form);

        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        modalDialog.appendChild(modalContent);
        modalDiv.appendChild(modalDialog);
        
        document.body.appendChild(modalDiv);

        // Form Submit Handler
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean up alert box
            alertBox.className = 'alert d-none';
            alertBox.textContent = '';

            // Simple validation and sanitization
            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();
            const msgVal = msgArea.value.trim();

            if (!nameVal || !emailVal || !msgVal) {
                alertBox.className = 'alert alert-danger mb-3 py-2 px-3 small';
                alertBox.textContent = 'All fields are required.';
                return;
            }

            // Mock submission simulation
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            setTimeout(() => {
                // Show Success securely via textContent
                alertBox.className = 'alert alert-success mb-3 py-2 px-3 small';
                alertBox.textContent = `Thank you, ${nameVal}! Your request for ${serviceSelect.value} has been sent successfully.`;
                
                // Reset Form
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Request';

                // Close Modal after success
                setTimeout(() => {
                    const modalInstance = bootstrap.Modal.getInstance(modalDiv);
                    if (modalInstance) modalInstance.hide();
                    alertBox.className = 'alert d-none';
                    alertBox.textContent = '';
                }, 2500);

            }, 1000);
        });
    };

    // Initialize the modal once
    createModal();

    // Trigger Modal display on clicking CTA elements
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('consultationModal');
            if (modalEl) {
                const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
                modalInstance.show();
            }
        });
    });
});
