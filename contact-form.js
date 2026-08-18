document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const progressSteps = Array.from(document.querySelectorAll('.progress-step'));
  
  const next1 = document.getElementById('next-1');
  const next2 = document.getElementById('next-2');
  const back2 = document.getElementById('back-2');
  const back3 = document.getElementById('back-3');
  const submitBtn = document.getElementById('submit-btn');
  const resetBtn = document.getElementById('reset-form');
  
  // Radio cards interaction
  document.querySelectorAll('.radio-card').forEach(card => {
    card.addEventListener('click', () => {
      const groupName = card.querySelector('input').name;
      // Remove selected from siblings
      document.querySelectorAll(`input[name="${groupName}"]`).forEach(input => {
        input.closest('.radio-card').classList.remove('selected');
      });
      // Add selected to clicked
      card.classList.add('selected');
      card.querySelector('input').checked = true;
      
      // Clear errors
      const errorDiv = document.getElementById(`${groupName.split('_')[0]}-error`);
      if (errorDiv) errorDiv.textContent = '';
    });
  });
  
  // Clear input errors on change
  ['name', 'email', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if(el) {
      el.addEventListener('input', () => {
        document.getElementById(`${id}-error`).textContent = '';
      });
    }
  });

  function goToStep(stepNum) {
    steps.forEach(step => step.classList.remove('active'));
    
    if (stepNum === 'success') {
      document.querySelector('[data-step="success"]').classList.add('active');
      document.querySelector('.form-progress').style.display = 'none';
      return;
    }
    
    document.querySelector(`[data-step="${stepNum}"]`).classList.add('active');
    document.querySelector('.form-progress').style.display = 'flex';
    
    progressSteps.forEach((progress, idx) => {
      progress.classList.remove('active', 'completed');
      if (idx + 1 < stepNum) {
        progress.classList.add('completed');
      } else if (idx + 1 === stepNum) {
        progress.classList.add('active');
      }
    });
  }
  
  next1.addEventListener('click', () => {
    const role = document.querySelector('input[name="role"]:checked');
    if (!role) {
      document.getElementById('role-error').textContent = 'Please select an option';
      return;
    }
    goToStep(2);
  });
  
  next2.addEventListener('click', () => {
    const query = document.querySelector('input[name="query_type"]:checked');
    if (!query) {
      document.getElementById('query-error').textContent = 'Please select a query type';
      return;
    }
    goToStep(3);
  });
  
  back2.addEventListener('click', () => goToStep(1));
  back3.addEventListener('click', () => goToStep(2));
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const honeypot = document.querySelector('input[name="honeypot"]');
    
    if (!name.value.trim()) {
      document.getElementById('name-error').textContent = 'Name is required';
      isValid = false;
      if (isValid) name.focus();
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
      document.getElementById('email-error').textContent = 'Valid email is required';
      if (isValid) {
        email.focus();
        isValid = false;
      }
    }
    
    if (!message.value.trim()) {
      document.getElementById('message-error').textContent = 'Message is required';
      if (isValid) {
        message.focus();
        isValid = false;
      }
    }
    
    if (isValid) {
      // Spam protection
      if (honeypot && honeypot.value) {
        goToStep('success'); // Silently reject
        return;
      }
      
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        goToStep('success');
      }, 1500);
    }
  });
  
  resetBtn.addEventListener('click', () => {
    form.reset();
    document.querySelectorAll('.radio-card').forEach(c => c.classList.remove('selected'));
    goToStep(1);
  });
});
