$(document).ready(function() {
    // 1. Initialize Tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // 2. Initialize Popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
      return new bootstrap.Popover(popoverTriggerEl)
    });

    // 3. jQuery: Handle event (click), show/hide element
    $('#greetBtn').click(function() {
        $('#greetAlert').removeClass('d-none').hide().fadeIn('fast');
        setTimeout(function() {
            $('#greetAlert').fadeOut('slow', function() {
                $(this).addClass('d-none');
            });
        }, 3000);
    });

    // 4. jQuery: Hover event on project cards 
    $('.project-card').hover(
        function() {
            $(this).css('border-color', '#0d6efd');
        }, 
        function() {
            $(this).css('border-color', '');
        }
    );

    // 5. jQuery: Trigger modal dynamically
    $('#openModalBtn').click(function() {
        // Trigger projectModal1
        var myModal = new bootstrap.Modal(document.getElementById('projectModal1'));
        myModal.show();
    });

    // 6. Form Validation (Bootstrap standard validation handling)
    $('#contactForm').submit(function(event) {
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        $(this).addClass('was-validated');
    });
});
