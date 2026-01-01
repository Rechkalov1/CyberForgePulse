<?php

ob_start();

function getFormValue(array $post, array $possibleNames): string {
    foreach ($possibleNames as $name) {
        if (isset($post[$name])) {
            return trim($post[$name]);
        }
    }
    return '';
}

$serviceNames = ['service-name', 'service', 'nameService', 'title_service', 'service_name', 'selected-service'];
$tariffNames = ['selected-tariff', 'tariff', 'selected_tariff', 'my-tariff', 'tariff-name'];
$hotelNames = ['name_hotel', 'hotel-title', 'title_hotel', 'selected-hotel'];

$selectedService = getFormValue($_POST, $serviceNames);
$selectedTariff = getFormValue($_POST, $tariffNames);
$selectedHotel = getFormValue($_POST, $hotelNames);

$data = implode("\n", $_POST);
$domain = $_SERVER["HTTP_HOST"];
$to = "lead@" . $domain;
$subject = "Lead";
$message = $data;
$headers = "From: sender@" . $domain;

if (mail($to, $subject, $message, $headers)) {
    // echo "The message has been sent successfully!";
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscribed Successfully</title>
    <link rel="stylesheet" href="static/base.css">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&family=Roboto:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
<link rel="icon" type="image/svg+xml" href="static/photos/favicon.svg">
</head>
<body>
    <header class="main-header">
        <div class="container header-content">
            <a href="./" class="site-branding">
                <img src="static/photos/logo.svg" alt="CyberForgePulse Logo" class="site-logo-img">
                <span class="site-title">CyberForgePulse</span>
            </a>
            <nav class="main-nav">
                <button class="burger-menu-toggle" aria-label="Toggle navigation">
                    <i class="bi bi-list"></i>
                </button>
                <ul class="nav-list">
                    <li><a href="index.html#hero-section">Home</a></li>
                    <li><a href="index.html#history-phenomenon">History</a></li>
                    <li><a href="index.html#figures-tactics">Tactics</a></li>
                    <li><a href="index.html#contact-form">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main>
        <div class="container" style=" padding-bottom: 80px;">
            <div style="min-height: 60vh; display: flex; align-items: center; justify-content: center;">
<div id="subscriptionContainer" class="subThanks">
  <h2 class="welcomeTitle">Thank You for Subscribing!</h2>
  <p class="confirmationMessage">
    Your subscription is confirmed – we're thrilled to have you with us. Get ready to receive the latest updates, insightful articles, and exclusive tips right to your inbox.
  </p>
  <p class="detailInfo">
    Stay tuned for modern content covering tech trends, lifestyle hacks, and more. Thanks again for joining our community!
  </p>
</div>
</div>
        </div>
    </main>

    <footer class="site-footer">
                   <div class="footer-column">
                <div class="box-footer-logo">
                <a href="./" class="footer-logo-link">
                    <img src="static/photos/logo.svg" alt="CyberForgePulse Logo" class="site-logo-img">
                    <h3>CyberForgePulse</h3>
                </a>
                </div>
            </div>        <div class="container footer-grid">
 
            <div class="footer-column">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="index.html#hero-section">Home</a></li>
                    <li><a href="index.html#history-phenomenon">History</a></li>
                    <li><a href="index.html#figures-tactics">Tactics</a></li>
                    <li><a href="index.html#contact-form">Contact</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h3>Legal</h3>
                <ul>
                    <li><a href="privacy-policy.html">Privacy Policy</a></li>
                    <li><a href="terms.html">Terms of Service</a></li>
                    <li><a href="legal-notice.html">Disclaimer</a></li>
                    <li><a href="cookie-notice.html">Cookie Policy</a></li>
                </ul>
            </div>
            <div class="footer-column newsletter-column">
                <h3>Subscribe to Our Newsletter</h3>
                <form action="newsletter-thankyou.php" method="POST" class="newsletter-form">
                    <input type="email" name="email" placeholder="Your email address" required>
                    <button type="submit" class="btn btn-secondary">Subscribe</button>
                </form>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2025 CyberForgePulse. All rights reserved.</p>
        </div>
    </footer>

    <div id="cookie-banner" class="cookie-banner">
        <div class="cookie-banner-content">
            <p>We use cookies to improve your experience. By continuing to browse, you agree to our <a href="cookie-notice.html">Cookie Policy</a>.</p>
            <div class="cookie-buttons">
                <button id="accept-all-cookies" class="btn btn-primary">Accept All</button>
                <button id="configure-cookies" class="btn btn-secondary">Configure</button>
            </div>
        </div>
    </div>

    <div id="cookie-settings-modal" class="modal-container">
        <div class="modal-content">
            <button class="close-button">&times;</button>
            <h3>Cookie Settings</h3>
            <p>Manage your cookie preferences. You can change these settings at any time.</p>
            <div class="cookie-category">
                <input type="checkbox" id="essential-cookies" checked disabled>
                <label for="essential-cookies">Essential Cookies <small>(Always active)</small></label>
                <p class="category-desc">These cookies are necessary for the website to function and cannot be switched off.</p>
            </div>
            <div class="cookie-category">
                <input type="checkbox" id="analytical-cookies">
                <label for="analytical-cookies">Analytical Cookies</label>
                <p class="category-desc">These cookies help us understand how visitors interact with our website, enabling us to improve it.</p>
            </div>
            <div class="cookie-category">
                <input type="checkbox" id="marketing-cookies">
                <label for="marketing-cookies">Marketing Cookies</label>
                <p class="category-desc">These cookies are used to track visitors across websites to display relevant advertisements.</p>
            </div>
            <button id="save-cookie-settings" class="btn btn-primary">Save Selection</button>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="static/theme.js"></script>
</body>
</html>
<?php
$page = ob_get_clean();

$page = str_replace('{{service-name-policy}}', htmlspecialchars($selectedService), $page);
$page = str_replace('{{tariff-name-policy}}', htmlspecialchars($selectedTariff), $page);
$page = str_replace('{{hotel-name-policy}}', htmlspecialchars($selectedHotel), $page);

echo $page;
?>