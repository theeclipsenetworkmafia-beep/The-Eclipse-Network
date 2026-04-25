const form = document.getElementById('applicationForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  message.className = 'message';

  const formData = new FormData(form);
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    telegram: formData.get('telegram'),
    role: formData.get('role'),
    motivation: formData.get('motivation')
  };

  try {
    const response = await fetch('/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || 'Ошибка отправки заявки.');
    }

    message.textContent = result.message;
    message.classList.add('success');
    form.reset();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add('error');
  }
});
