document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('.waitlist-form');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput.value.trim();

      if (email) {
        alert('Thank you! You have been added to the waitlist.\n\nEmail: ' + email);
        form.reset();
      }
    });
  });
});
