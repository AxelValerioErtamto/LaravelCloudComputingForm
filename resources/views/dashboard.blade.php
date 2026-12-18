<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Dashboard · Cloud Computing 2025</title>

    @include('registration.partials.styles')
    @vite(['resources/js/app.js'])
</head>

<body>
    <main class="card dashboard-card">

        <header class="card-header">
            <svg class="cloud" viewBox="0 0 64 40" aria-hidden="true">
                <path d="M50 38H16A14 14 0 0 1 14.6 10.1 18 18 0 0 1 48.6 13.1 12.5 12.5 0 0 1 50 38Z"
                      fill="currentColor"/>
            </svg>

            <h1>Cloud Computing 2025</h1>
            <p>Student Dashboard</p>
        </header>

        <div class="card-body" id="dashboard">

            <p id="loading" class="loading">
                Loading your dashboard…
            </p>

            <div id="dashboard-error" class="alert alert-error"
                 role="alert" hidden></div>

            <div id="dashboard-content" hidden>

                <h2 id="welcome-message" class="welcome"></h2>

                <p class="dashboard-subtitle">
                    Your registration overview
                </p>

                <div class="stats-grid">

                    <div class="stat-box">
                        <p class="stat-label">
                            Total Registrations
                        </p>

                        <h2 id="registration-count"
                            class="stat-number"
                            aria-live="polite">
                            —
                        </h2>

                        <span id="live-status" class="live-status">
                            Connecting…
                        </span>
                    </div>

                    <div class="stat-box">
                        <p class="stat-label">
                            Email Status
                        </p>

                        <h2 id="verification-status"
                            class="verified">
                            —
                        </h2>

                        <span class="stat-description">
                            Supabase Authentication
                        </span>
                    </div>

                </div>

                <div class="profile-section">

                    <h3>Student Information</h3>

                    <div class="profile-row">
                        <span>Full Name</span>
                        <strong id="student-name">—</strong>
                    </div>

                    <div class="profile-row">
                        <span>Email</span>
                        <strong id="student-email">—</strong>
                    </div>

                    <div class="profile-row">
                        <span>Birthdate</span>
                        <strong id="student-birthdate">—</strong>
                    </div>

                    <div class="profile-row">
                        <span>Registered On</span>
                        <strong id="student-created">—</strong>
                    </div>

                </div>

                <button class="btn logout-btn" id="logout-btn">
                    Logout
                </button>

            </div>

        </div>
    </main>
</body>
</html>