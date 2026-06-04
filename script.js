const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const contactData = {
        name: document.getElementById('name').value,
        company: document.getElementById('company').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value,
        submittedAt: new Date().toLocaleString()
    };

    const existing = JSON.parse(localStorage.getItem('contacts') || '[]');

    existing.push(contactData);

    localStorage.setItem('contacts', JSON.stringify(existing));

    document.getElementById('success-msg').style.display = 'block';

    form.reset();
});