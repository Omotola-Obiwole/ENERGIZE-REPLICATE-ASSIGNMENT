document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburgerButton = document.querySelector('.hamburger-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    const keyMenuLinks = document.querySelectorAll('.mobile-menu a, .mobile-menu button'); 

    hamburgerButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        hamburgerButton.classList.toggle('open'); 
    });

    // Close mobile menu when a link or button inside it is clicked
    keyMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                hamburgerButton.classList.remove('open');
            }
        });
    });

    // FAQ Accordion
    const faqGroupings = document.querySelectorAll('.faq-grouping');

    faqGroupings.forEach(group => {
        const header = group.querySelector('.faq-grouping-header');
        const body = group.querySelector('.faq-group-body');
        const icon = header.querySelector('i');

        header.addEventListener('click', () => {
            // Close all other open FAQ items
            faqGroupings.forEach(otherGroup => {
                if (otherGroup !== group && otherGroup.classList.contains('open')) {
                    otherGroup.classList.remove('open');
                    otherGroup.querySelector('.faq-group-body').classList.remove('open');
                    const otherIcon = otherGroup.querySelector('.faq-grouping-header i');
                    if (otherIcon.classList.contains('fa-minus')) {
                        otherIcon.classList.remove('fa-minus');
                        otherIcon.classList.add('fa-plus');
                        otherIcon.style.transform = ''; // Reset transform for plus
                    }
                }
            });

            // Toggle the clicked FAQ item
            group.classList.toggle('open');
            body.classList.toggle('open');

            if (group.classList.contains('open')) {
                if (icon.classList.contains('fa-plus')) {
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                    // icon.style.transform = 'rotate(45deg)'; // Or specific transform for 'X'
                }
            } else {
                if (icon.classList.contains('fa-minus')) {
                    icon.classList.remove('fa-minus');
                    icon.classList.add('fa-plus');
                    // icon.style.transform = '';
                }
            }
        });
    });

    // FAQ Filtering (Optional, based on common designs, not directly in HTML but good practice)
    const faqMainMenu = document.querySelector('.faq-main-menu');
    if (faqMainMenu) {
        faqMainMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                // Remove 'active' from all menu items
                faqMainMenu.querySelectorAll('li').forEach(item => item.classList.remove('active'));
                // Add 'active' to the clicked item
                e.target.classList.add('active');

                // In a real application, you would filter the FAQ content here
                // For this example, we'll just demonstrate the active state change.
                console.log(`Filtering by: ${e.target.textContent}`);
            }
        });
    }

});