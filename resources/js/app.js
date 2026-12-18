import { supabase } from './supabase';

const registrationForm = document.getElementById('registration-form');

if (registrationForm) {
    registrationForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('password_confirmation').value;
        const birthdate = document.getElementById('birthdate').value;

        const button = document.getElementById('submit-btn');
        const message = document.getElementById('auth-message');

        function showMessage(text, success = false) {
            message.hidden = false;
            message.className = success
                ? 'alert alert-success'
                : 'alert alert-error';

            message.textContent = text;
        }

        if (!name) {
            showMessage('Please enter your full name.');
            return;
        }

        if (password !== confirmPassword) {
            showMessage('Passwords do not match.');
            return;
        }

        if (password.length < 8) {
            showMessage('Password must contain at least 8 characters.');
            return;
        }

        button.disabled = true;
        button.textContent = 'Registering…';

        try {
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: name,
                        birthdate: birthdate
                    },
                    emailRedirectTo: window.location.origin + '/dashboard'
                }
            });

            if (error) {
                throw error;
            }

            if (data.session) {
                window.location.href = '/dashboard';
                return;
            }

            showMessage(
                'Check your email for a registration confirmation link.',
                true
            );

            registrationForm.reset();

        } catch (error) {
            showMessage(error.message);
        } finally {
            button.disabled = false;
            button.textContent = 'Register for Cloud Computing 2025';
        }
    });
}

const welcomeMessage = document.getElementById('welcome-message');

if (welcomeMessage) {
    async function loadDashboard() {
        const { data: { user }, error } = await supabase.auth.getUser();

        if (error || !user) {
            window.location.replace('/registration');
            return;
        }

        welcomeMessage.textContent =
            'Welcome, ' + (user.user_metadata.full_name || 'Student') + '!';

        document.getElementById('student-email').textContent =
            user.email;

        const logoutButton = document.getElementById('logout-btn');

        logoutButton.hidden = false;

        logoutButton.addEventListener('click', async () => {
            const { error } = await supabase.auth.signOut();

            if (error) {
                alert(error.message);
                return;
            }

            window.location.replace('/registration');
        });
    }

    loadDashboard();
}