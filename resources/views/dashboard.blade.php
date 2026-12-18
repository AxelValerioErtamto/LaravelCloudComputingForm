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
    <main class="card">
        <header class="card-header">
            <h1>Cloud Computing 2025</h1>
            <p>Student Dashboard</p>
        </header>

        <div class="card-body">
            <h2 id="welcome-message">Checking your account…</h2>

            <p id="student-email"></p>

            <button class="btn" id="logout-btn" hidden>
                Logout
            </button>
        </div>
    </main>
</body>
</html>