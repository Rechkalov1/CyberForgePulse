$(document).ready(function() {
    // Smooth scroll for anchor links
    $(".main-nav a, .hero-content .btn, .footer-grid a").on('click', function(event) {
        if (this.hash !== "") {
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function() {
                window.location.hash = hash;
            });

            // Close mobile menu if open
            if ($('.nav-list').hasClass('active')) {
                $('.nav-list').removeClass('active');
            }
        }
    });

    // Burger menu toggle
    $('.burger-menu-toggle').on('click', function() {
        $('.nav-list').toggleClass('active');
    });

    // Block 6: Modals for game cards
    var cardDetails = {
        'i-piece': {
            title: 'The Stick (I-piece): Hero of Salvation',
            text: 'The I-piece, a straight line of four blocks, is the most coveted Tetromino. It\'s the only piece capable of clearing four lines at once, known as a \"Tetris.\" Mastering its placement is key to high scores and efficiently reducing your stack height. Always try to keep a single-column \"well\" open on one side of your playfield, waiting for this hero to drop and clear multiple lines.',
            image: ''
        },
        'o-piece': {
            title: 'The Square (O-piece): Stability',
            text: 'The O-piece, a 2x2 square, is unique because it cannot be rotated. While seemingly simple, its fixed shape makes it perfect for filling specific 2x2 gaps and creating a stable, flat base for your stack. Avoid placing it in a way that creates single-block holes underneath, as these can be very difficult to fill later.',
            image: ''
        },
        'l-j-pieces': {
            title: 'L/J-pieces: Avoiding Holes',
            text: 'The L and J pieces are mirror images of each other, shaped like an \"L.\" They are excellent for filling corners and building up the sides of your playfield. The common mistake is to place them haphazardly, creating awkward gaps. Always try to orient them so that they contribute to a flat surface or fill existing indentations, preventing holes that are hard to clear.',
            image: ''
        },
        's-z-pieces': {
            title: 'S/Z-pieces: The Trickiest Ones',
            text: 'The S and Z pieces are also mirror images, resembling a zig-zag. These are often considered the most challenging Tetrominoes to place efficiently due to their irregular shape. They are best used to fill small, staggered gaps or to \"skim\" off the top of an uneven stack. Careful rotation and foresight are required to avoid creating new, problematic gaps.',
            image: ''
        },
        't-piece': {
            title: 'T-piece: Queen of Rotations',
            text: 'The T-piece, shaped like a \"T,\" is incredibly versatile. While it can be used for simple line clears, advanced players utilize it for \"T-spins,\" a technique involving rotating the T-piece into a tight space for bonus points. Even without T-spins, its three rotational states allow it to fit into various configurations, making it valuable for filling almost any type of gap.',
            image: ''
        },
        'building-well': {
            title: 'Building a \"Well\" for Tetris',
            text: 'One of the most fundamental and effective strategies in Tetris is to build a \"well.\" This involves leaving a single vertical column completely open on one side of your playfield, while building up the rest of your blocks around it. The goal is to wait for an I-piece (the stick) to drop into this well, clearing four lines simultaneously (a Tetris) and earning a significant score bonus. Maintaining this well requires careful planning and placement of all other Tetrominoes.',
            image: ''
        }
    };

    $('.game-card .btn-card-detail').on('click', function() {
        var cardId = $(this).closest('.game-card').data('card-id');
        var detail = cardDetails[cardId];

        if (detail) {
            $('#modal-title').text(detail.title);
            $('#modal-text').html(detail.text);
            if (detail.image) {
                $('#modal-image').attr('src', detail.image).show();
            } else {
                $('#modal-image').hide();
            }
            $('#modal-container').addClass('active');
        }
    });

    $('#modal-container .close-button, #modal-container').on('click', function(event) {
        if ($(event.target).is('#modal-container') || $(event.target).is('.close-button')) {
            $('#modal-container').removeClass('active');
        }
    });

    // Block 7: Accordion for typical mistakes
    $('.accordion-header').on('click', function() {
        $(this).toggleClass('active');
        $(this).next('.accordion-body').toggleClass('active');
    });

    // Block 10: Lightbox for gallery images
    $('.gallery-item img').on('click', function() {
        var imgSrc = $(this).attr('src');
        var imgCaption = $(this).data('caption');

        $('#lightbox-img').attr('src', imgSrc);
        $('#lightbox-caption').text(imgCaption);
        $('#lightbox-modal').fadeIn();
    });

    $('.lightbox-close, #lightbox-modal').on('click', function(event) {
        if ($(event.target).is('.lightbox-modal') || $(event.target).is('.lightbox-close')) {
            $('#lightbox-modal').fadeOut();
        }
    });

    // Block 11: Contact Form Validation
    $('#feedback-form').on('submit', function(event) {
        event.preventDefault();
        var form = $(this);
        var isValid = true;

        // Clear previous error messages
        form.find('.error-message').hide();
        form.find('input, select, textarea').removeClass('input-error');
        $('#form-status').removeClass('success error').text('');

        // Validate Name
        var nameInput = $('#name');
        if (nameInput.val().trim() === '') {
            nameInput.addClass('input-error');
            nameInput.next('.error-message').text('Please enter your name.').show();
            isValid = false;
        }

        // Validate Email
        var emailInput = $('#email');
        var emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!emailRegex.test(emailInput.val().trim())) {
            emailInput.addClass('input-error');
            emailInput.next('.error-message').text('Please enter a valid email address (e.g., user@example.com).').show();
            isValid = false;
        }

        // Validate Subject
        var subjectSelect = $('#subject');
        if (subjectSelect.val() === '') {
            subjectSelect.addClass('input-error');
            subjectSelect.next('.error-message').text('Please select a subject.').show();
            isValid = false;
        }

        // Validate Privacy Consent
        var privacyConsent = $('#privacy-consent');
        if (!privacyConsent.is(':checked')) {
            privacyConsent.closest('.checkbox-group').find('.error-message').text('You must agree to the privacy policy.').show();
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission
            $('#form-status').addClass('success').text('Message sent successfully! We will get back to you soon.');
            form[0].reset();
            // In a real scenario, you would send data via AJAX:
            // $.ajax({
            //     url: form.attr('action'),
            //     method: form.attr('method'),
            //     data: form.serialize(),
            //     success: function(response) {
            //         $('#form-status').addClass('success').text('Message sent successfully!');
            //         form[0].reset();
            //     },
            //     error: function() {
            //         $('#form-status').addClass('error').text('There was an error sending your message. Please try again.');
            //     }
            // });
        } else {
            $('#form-status').addClass('error').text('Please correct the errors in the form.');
        }
    });

    // Cookie Banner Logic
    var cookieBanner = $('#cookie-banner');
    var cookieSettingsModal = $('#cookie-settings-modal');

    function getCookieConsent() {
        try {
            return JSON.parse(localStorage.getItem('cookieConsent'));
        } catch (e) {
            console.error('Error parsing cookie consent from localStorage', e);
            return null;
        }
    }

    function saveCookieConsent(settings) {
        try {
            localStorage.setItem('cookieConsent', JSON.stringify(settings));
        } catch (e) {
            console.error('Error saving cookie consent to localStorage', e);
        }
    }

    function initializeCookieBanner() {
        var consent = getCookieConsent();
        if (!consent) {
            cookieBanner.fadeIn();
        } else {
            // Consent already given, apply settings if needed (e.g., initialize analytics)
            // console.log('Cookie consent already exists:', consent);
        }
    }

    $('#accept-all-cookies').on('click', function() {
        var settings = {
            essential: true,
            analytical: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };
        saveCookieConsent(settings);
        cookieBanner.fadeOut();
    });

    $('#configure-cookies').on('click', function() {
        var consent = getCookieConsent();
        if (consent) {
            $('#analytical-cookies').prop('checked', consent.analytical);
            $('#marketing-cookies').prop('checked', consent.marketing);
        } else {
            // Default for configure if no prior consent
            $('#analytical-cookies').prop('checked', false);
            $('#marketing-cookies').prop('checked', false);
        }
        cookieSettingsModal.addClass('active');
    });

    $('#save-cookie-settings').on('click', function() {
        var settings = {
            essential: true, // Essential are always true
            analytical: $('#analytical-cookies').is(':checked'),
            marketing: $('#marketing-cookies').is(':checked'),
            timestamp: new Date().toISOString()
        };
        saveCookieConsent(settings);
        cookieSettingsModal.removeClass('active');
        cookieBanner.fadeOut();
    });

    $('#cookie-settings-modal .close-button, #cookie-settings-modal').on('click', function(event) {
        if ($(event.target).is('#cookie-settings-modal') || $(event.target).is('.close-button')) {
            cookieSettingsModal.removeClass('active');
        }
    });

    initializeCookieBanner();
});