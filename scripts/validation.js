document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('feedbackForm');
  if (!form) return;

  function clearErrors() {
    document.querySelectorAll('.input.is-danger, .textarea.is-danger, .select.is-danger').forEach(el => {
      el.classList.remove('is-danger');
    });
    document.querySelectorAll('.help.is-danger.generated').forEach(el => el.remove());
  }

  function showError(fieldEl, message) {
    const field = fieldEl.closest('.field') || fieldEl.parentNode;
    const input = field.querySelector('input, textarea, select, .input, .textarea, .select');
    if (input) {
      input.classList.add('is-danger');
    }
    const help = document.createElement('p');
    help.classList.add('help', 'is-danger', 'generated');
    help.textContent = message;
    field.appendChild(help);
  }

  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    clearErrors();

    let isValid = true;

    const fullname = document.getElementById('fullname');
    const fullnameValue = (fullname.value || '').trim();
    const words = fullnameValue.split(/\s+/).filter(w => w.length > 0);
    if (!fullnameValue) {
      showError(fullname, 'Поле обязательно для заполнения');
      isValid = false;
    } else if (words.length < 2) {
      showError(fullname, 'Введите минимум имя и фамилию (2 слова)');
      isValid = false;
    }

    const email = document.getElementById('email');
    const emailValue = (email.value || '').trim();
    if (!emailValue) {
      showError(email, 'Email обязателен');
      isValid = false;
    } else if (!isValidEmail(emailValue)) {
      showError(email, 'Введите корректный email');
      isValid = false;
    }

    const subject = document.getElementById('subject');
    const subjectValue = (subject.value || '').trim();
    if (!subjectValue) {
      showError(subject, 'Выберите тему обращения');
      isValid = false;
    }

    const message = document.getElementById('message');
    const messageValue = (message.value || '').trim();
    if (!messageValue) {
      showError(message, 'Напишите сообщение');
      isValid = false;
    } else if (messageValue.length > 500) {
      showError(message, 'Сообщение не должно превышать 500 символов');
      isValid = false;
    }

    const agreement = document.getElementById('agreement');
    if (!agreement.checked) {
      showError(agreement, 'Требуется согласие на обработку данных');
      isValid = false;
    }

    if (!isValid) {
      const firstError = form.querySelector('.is-danger');
      if (firstError && typeof firstError.focus === 'function') firstError.focus();
      return;
    }

    const formData = {
      fullname: fullnameValue,
      email: emailValue,
      subject: subjectValue,
      message: messageValue
    };

    const validEvent = new CustomEvent('formValid', { detail: formData });
    document.dispatchEvent(validEvent);

    alert('Форма успешно отправлена! Данные выведены в консоль.');
    form.reset();
  });

  form.addEventListener('input', function(e) {
    const target = e.target;
    const field = target.closest('.field');
    if (!field) return;
    field.querySelectorAll('.help.is-danger.generated').forEach(el => el.remove());
    const input = field.querySelector('input, textarea, select, .input, .textarea, .select');
    if (input) input.classList.remove('is-danger');
  });
});
