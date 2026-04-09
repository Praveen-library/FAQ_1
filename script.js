document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.faq-card');

    cards.forEach(card => {
        // Accessibility and Touch Support
        // Adding click events ensures touch devices can toggle the answer similar to modern hover interactions.
        card.addEventListener('click', (e) => {
            // Prevent multiple toggles if highlighting text inside
            if (e.target.tagName.toLowerCase() === 'p') return;
            
            const isActive = card.classList.contains('active');
            
            // Un-comment below to act like an accordion where only 1 stays open
            /* cards.forEach(c => c.classList.remove('active')); */
            
            if (isActive) {
                card.classList.remove('active');
            } else {
                card.classList.add('active');
            }
        });
    });
});
