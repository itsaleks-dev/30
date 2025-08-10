function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const re =
    /^(?!.*\.\.)(?!\.)(?!.*\.$)[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/i;
  return re.test(email.trim());
}

function isValidUrl(url) {
  if (typeof url !== 'string') return false;
  const re =
    /^(https?:\/\/)(?:www\.)?(?:[A-Za-z0-9]|xn--)(?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.(?:[A-Za-z0-9]|xn--)(?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+(?::\d{2,5})?(?:\/[^\s?#]*)?(?:\?[^\s#]*)?(?:#[^\s]*)?$/i;
  return re.test(url.trim());
}

const form = document.getElementById('demoForm');
const emailInput = document.getElementById('email');
const urlInput = document.getElementById('url');
const resultBox = document.getElementById('result');

function setFieldState(inputEl, { ok, message }) {
  const field = inputEl?.closest?.('.field');
  if (!field) return;

  field.classList.remove('field--ok', 'field--bad');

  const errorEl = field.querySelector('.field__error');
  if (errorEl) errorEl.textContent = '';

  if (ok === true) {
    field.classList.add('field--ok');
  } else if (ok === false) {
    field.classList.add('field--bad');
    if (message && errorEl) errorEl.textContent = message;
  }
};

function validateEmailField() {
  const value = emailInput.value.trim();
  if (!value) {
    setFieldState(emailInput, { ok: null });
    return false;
  };
  const ok = isValidEmail(value);
  setFieldState(emailInput, { ok, message: ok ? '' : 'Невалідний email.' });
  return ok;
};

function validateUrlField() {
  const value = urlInput.value.trim();
  if (!value) {
    setFieldState(urlInput, { ok: null });
    return false;
  }
  const ok = isValidUrl(value);
  setFieldState(urlInput, { ok, message: ok ? '' : 'Невалідний URL. Має бути http/https.' });
  return ok;
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailOk = validateEmailField();
  const urlOk = validateUrlField();

  resultBox.classList.remove('result--ok', 'result--bad');
  if (emailOk && urlOk) {
    resultBox.textContent = 'Все виглядає добре ✅';
    resultBox.classList.add('result--ok');
  } else {
    resultBox.textContent = 'Перевірте поля вище ❗';
    resultBox.classList.add('result--bad');
  }
});

emailInput.addEventListener('input', validateEmailField);
urlInput.addEventListener('input', validateUrlField);
