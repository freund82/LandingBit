// Phone mask
document.getElementById('phone').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.startsWith('8')) {
    value = '7' + value.slice(1);
  }
  if (value.startsWith('7')) {
    let formatted = '+7';
    if (value.length > 1) {
      formatted += ' (' + value.slice(1, 4);
    }
    if (value.length >= 4) {
      formatted += ') ' + value.slice(4, 7);
    }
    if (value.length >= 7) {
      formatted += '-' + value.slice(7, 9);
    }
    if (value.length >= 9) {
      formatted += '-' + value.slice(9, 11);
    }
    e.target.value = formatted;
  }
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Hide previous messages
  document.getElementById('errorMessage').style.display = 'none';
  document.getElementById('successMessage').style.display = 'none';

  // Check checkboxes
  const personalData = document.getElementById('personalData').checked;
  const privacyPolicy = document.getElementById('privacyPolicy').checked;

  // Validate checkboxes
  if (!personalData || !privacyPolicy) {
    document.getElementById('errorMessage').style.display = 'block';
    // Scroll to error message
    document
      .getElementById('errorMessage')
      .scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  // Get form data
  const formData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value,
    personalData: personalData,
    privacyPolicy: privacyPolicy,
  };

  // Here you would normally send data to server
  // For now, we'll just show success message
  console.log('Form data:', formData);

  // Show success message
  document.getElementById('successMessage').style.display = 'block';

  // Reset form
  this.reset();

  // Hide success message after 5 seconds
  setTimeout(function () {
    document.getElementById('successMessage').style.display = 'none';
  }, 5000);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});
