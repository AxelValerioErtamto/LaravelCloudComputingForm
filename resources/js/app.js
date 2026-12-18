import { supabase } from './supabase';

// ==========================================
// SHARED FUNCTIONS
// ==========================================

function showMessage(text, success = false) {
    const message = document.getElementById('auth-message');

    if (!message) return;

    message.hidden = false;

    message.className = success
        ? 'alert alert-success'
        : 'alert alert-error';

    message.textContent = text;
}

function formatDate(value, dateOnly = false) {
    if (!value) return '—';

    const date = new Date(dateOnly ? value + 'T00:00:00' : value);

    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// ==========================================
// REGISTRATION
// ==========================================

const registrationForm = document.getElementById('registration-form');

if (registrationForm) {
    registrationForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword =
            document.getElementById('password_confirmation').value;
        const birthdate = document.getElementById('birthdate').value;

        const button = document.getElementById('submit-btn');

        if (button.disabled) return;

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
                email,
                password,

                options: {
                    data: {
                        full_name: name,
                        birthdate
                    },

                    emailRedirectTo:
                        window.location.origin + '/dashboard'
                }
            });

            if (error) throw error;

            if (data.session) {
                window.location.replace('/dashboard');
                return;
            }

            showMessage(
                'Check your email for a confirmation link. Already registered? Please log in.',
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

// ==========================================
// LOGIN
// ==========================================

const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        const button = document.getElementById('login-btn');

        if (button.disabled) return;

        button.disabled = true;
        button.textContent = 'Logging in…';

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            window.location.replace('/dashboard');

        } catch (error) {
            showMessage(error.message);

        } finally {
            button.disabled = false;
            button.textContent = 'Login';
        }
    });
}

// ==========================================
// DASHBOARD
// ==========================================

const dashboard = document.getElementById('dashboard');

let realtimeChannel = null;

if (dashboard) {
    loadDashboard();

    supabase.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
            document.getElementById('dashboard-content').hidden = true;
            window.location.replace('/login');
        }
    });
}

function dashboardError(text) {
    const errorBox = document.getElementById('dashboard-error');

    errorBox.hidden = false;
    errorBox.textContent = text;
}

async function loadDashboard() {
    try {
        // Verify the authenticated user with Supabase
        const { data: { user }, error } =
            await supabase.auth.getUser();

        if (error || !user) {
            window.location.replace('/login');
            return;
        }

        // Retrieve the student's profile
        const { data: profile, error: profileError } =
            await supabase
                .from('profiles')
                .select('full_name, birthdate, created_at')
                .eq('id', user.id)
                .maybeSingle();

        if (profileError) {
            dashboardError('Unable to load your profile.');
            console.error(profileError.message);
        } else if (!profile) {
            dashboardError('Your student profile could not be found.');
        }

        const name =
            profile?.full_name ||
            user.user_metadata?.full_name ||
            'Student';

        document.getElementById('welcome-message').textContent =
            'Welcome, ' + name + '!';

        document.getElementById('student-name').textContent =
            name;

        document.getElementById('student-email').textContent =
            user.email;

        document.getElementById('student-birthdate').textContent =
            formatDate(profile?.birthdate, true);

        document.getElementById('student-created').textContent =
            formatDate(profile?.created_at || user.created_at);

        document.getElementById('verification-status').textContent =
            user.email_confirmed_at ? '✓ Verified' : 'Pending';

        document.getElementById('loading').hidden = true;
        document.getElementById('dashboard-content').hidden = false;

        // Start listening for database changes
        setupRealtime();

    } catch (error) {
        document.getElementById('loading').hidden = true;
        dashboardError(error.message);
    }
}

// ==========================================
// SUPABASE REALTIME DATABASE
// ==========================================

let countVersion = 0;
let realtimeConnected = false;

function updateLiveStatus(text, state = '') {
    const status = document.getElementById('live-status');

    status.textContent = text;
    status.className = 'live-status ' + state;
}

function displayCount(total) {
    document.getElementById('registration-count').textContent =
        Number(total).toLocaleString();

    if (realtimeConnected) {
        updateLiveStatus('Live updates', 'connected');
    }
}

async function loadRegistrationCount() {
    const version = ++countVersion;

    const { data, error } = await supabase
        .from('registration_stats')
        .select('total')
        .eq('id', 1)
        .single();

    // Prevent an older request overwriting a newer live update
    if (version !== countVersion) return;

    if (error) {
        console.error(error.message);
        updateLiveStatus('Count unavailable', 'disconnected');
        return;
    }

    displayCount(data.total);
}

function setupRealtime() {
    // Get the current registration count
    loadRegistrationCount();

    // Listen for future changes
    realtimeChannel = supabase
        .channel('registration-counter')
        .on(
            'postgres_changes',
            {
                event: 'UPDATE',
                schema: 'public',
                table: 'registration_stats',
                filter: 'id=eq.1'
            },
            (payload) => {
                countVersion++;

                displayCount(payload.new.total);

                console.log(
                    'Realtime registration count:',
                    payload.new.total
                );
            }
        )
        .subscribe((status) => {
            console.log('Realtime status:', status);

            if (status === 'SUBSCRIBED') {
                realtimeConnected = true;

                updateLiveStatus('Live updates', 'connected');

                // Refresh after connecting or reconnecting
                loadRegistrationCount();
            }

            if (
                status === 'CHANNEL_ERROR' ||
                status === 'TIMED_OUT' ||
                status === 'CLOSED'
            ) {
                realtimeConnected = false;

                updateLiveStatus(
                    'Live updates disconnected',
                    'disconnected'
                );
            }
        });
}

// ==========================================
// LOGOUT
// ==========================================

const logoutButton = document.getElementById('logout-btn');

if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
        logoutButton.disabled = true;
        logoutButton.textContent = 'Logging out…';

        try {
            const { error } = await supabase.auth.signOut({
                scope: 'local'
            });

            if (error) throw error;

            if (realtimeChannel) {
                await supabase.removeChannel(realtimeChannel);
            }

            window.location.replace('/login');

        } catch (error) {
            dashboardError(error.message);

            logoutButton.disabled = false;
            logoutButton.textContent = 'Logout';
        }
    });
}