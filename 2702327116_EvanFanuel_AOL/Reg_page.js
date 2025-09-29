document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registerForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const age = parseInt(document.getElementById('age').value.trim());
        const gender = document.getElementById('gender').value.trim();

        if (name === '' || email === '' || password === '' || isNaN(age) || gender === '') {
            alert('All fields are required!');
            return;
        }

        if (name.length < 3) {
            alert('Name at least 3 character.');
            return;
        }

        if (password.length < 6) {
            alert('Password at least 6 digits.');
            return;
        }

        if (age < 1 || age > 100) {
            alert('Age must be between 1 to 100.');
            return;
        }

        alert('Registration successful!');
        window.location.href = 'Home_page.html';
        form.reset();
    });
});
