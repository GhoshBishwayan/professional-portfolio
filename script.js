document.addEventListener('DOMContentLoaded', function() {
  // 1. Set current copyright year
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navbar Menu Toggle
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const navLinksItems = document.querySelectorAll('.nav-link');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      const icon = hamburgerBtn.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close mobile menu when clicking any nav link
    navLinksItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburgerBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 3. Scroll Active Link Highlighting
  const sections = document.querySelectorAll('section[id]');
  
  function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink);

  // 4. Scroll To Top Button Visibility & Logic
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

// 5. Open Gmail New Message Compose for Service Cards directly to ghoshbishwayan@gmail.com
function openEmailDraft(serviceName) {
  const email = 'ghoshbishwayan@gmail.com';
  const subject = encodeURIComponent(`Inquiry Regarding ${serviceName} Services`);
  const body = encodeURIComponent(`Hi Bishwayan,\n\nI would like to inquire about your ${serviceName} services.\n\nBest regards,`);
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
  
  window.open(gmailComposeUrl, '_blank');
}

// 6. Handle Contact Form Submission - Sends email directly to ghoshbishwayan@gmail.com inbox
function handleFormSubmit(event) {
  event.preventDefault();
  
  const form = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const responseMsg = document.getElementById('form-response-msg');
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  }

  // 1. Direct API dispatch to send message straight to ghoshbishwayan@gmail.com inbox
  fetch('https://formsubmit.co/ajax/ghoshbishwayan@gmail.com', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      name: name,
      email: email,
      subject: subject,
      message: message,
      _subject: `New Portfolio Message from ${name}: ${subject}`
    })
  })
  .then(response => response.json())
  .then(data => {
    if (responseMsg) {
      responseMsg.style.display = 'block';
      responseMsg.style.color = '#12161f';
      responseMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent directly to Bishwayan\'s inbox (ghoshbishwayan@gmail.com).';
    }
    form.reset();
  })
  .catch(error => {
    console.log('FormSubmit notice:', error);
    // Fallback display
    if (responseMsg) {
      responseMsg.style.display = 'block';
      responseMsg.style.color = '#12161f';
      responseMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Your message draft has been prepared for ghoshbishwayan@gmail.com.';
    }
  })
  .finally(() => {
    // 2. Also open Gmail compose as convenience fallback
    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ghoshbishwayan@gmail.com&su=${mailtoSubject}&body=${mailtoBody}`;
    window.open(gmailUrl, '_blank');

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    }
  });
}
