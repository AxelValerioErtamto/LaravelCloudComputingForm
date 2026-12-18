<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Login · Cloud Computing 2025</title>

    @include('registration.partials.styles')
    @vite(['resources/js/app.js'])
</head>

<body>
    <main class="card">
        <header class="card-header">
            <svg class="cloud" viewBox="0 0 64 40" aria-hidden="true">
                <path d="M50 38H16A14 14 0 0 1 14.6 10.1 18 18 0 0 1 48.6 13.1 12.5 12.5 0 0 1 50 38Z"
                      fill="currentColor"/>
            </svg>

            <h1>Cloud Computing 2025</h1>
            <p>Student Login</p>
        </header>

        <form id="login-form" class="card-body" method="POST">

            <div id="auth-message" role="alert" hidden></div>

            <div class="field">
                <label for="email">Student Email</label>

                <input
                    id="email"
                    type="email"
                    placeholder="Enter your student email"
                    autocomplete="email"
                    required
                >
            </div>

            <div class="field">
                <label for="password">Password</label>

                <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    autocomplete="current-password"
                    required
                >
            </div>

            <button type="submit" class="btn" id="login-btn">
                Login
            </button>

            <p class="auth-link">
                Don't have an account?
                <a href="/registration">Register here</a>
            </p>

        </form>
    </main>
</body>
</html>