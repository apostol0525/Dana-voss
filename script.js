 const dividers = document.querySelectorAll('.pulse-divider');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.4 });
  dividers.forEach(d => observer.observe(d));
 
  const assessmentForm = document.getElementById('assessmentForm');
  const formStatus = document.getElementById('formStatus');
 
  assessmentForm.addEventListener('submit', function (e) {
    e.preventDefault();
 
    const data = new FormData(assessmentForm);
    const submitBtn = assessmentForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
 
    fetch(assessmentForm.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(response => {
        if (response.ok) {
          formStatus.textContent = "Thanks — I'll get back to you within 24 hours.";
          formStatus.style.display = 'block';
          assessmentForm.reset();
        } else {
          formStatus.textContent = "Something went wrong. Please try again or email directly.";
          formStatus.style.display = 'block';
        }
      })
      .catch(() => {
        formStatus.textContent = "Something went wrong. Please try again or email directly.";
        formStatus.style.display = 'block';
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request assessment';
      });
  });