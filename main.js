document.addEventListener('DOMContentLoaded', () => {
    // Form submission handling
    const trialForm = document.getElementById('trial-form');
    
    if (trialForm) {
        trialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('parent-name').value;
            const email = document.getElementById('parent-email').value;
            const phone = document.getElementById('phone').value;
            const grade = document.getElementById('grade').value;
            
            console.log('Form Submitted:', { name, email, phone, grade });
            
            // Simple success message
            const formCard = document.querySelector('.form-card');
            formCard.innerHTML = `
                <div style="text-align: center; padding: 40px 0;">
                    <div style="font-size: 50px; margin-bottom: 20px;">🎉</div>
                    <h2 style="margin-bottom: 10px;">Thank you, ${name}!</h2>
                    <p>Your free trial class has been booked. Our counselor will call you shortly to confirm the schedule.</p>
                    <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 20px;">Book another class</button>
                </div>
            `;
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple scroll animation for cards
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
