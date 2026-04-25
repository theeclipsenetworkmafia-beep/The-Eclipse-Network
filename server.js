const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const submissionsFile = path.join(__dirname, 'submissions.json');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/apply', (req, res) => {
  const { name, email, telegram, role, motivation } = req.body;

  if (!name || !email || !telegram || !role || !motivation) {
    return res.status(400).json({ error: 'Все поля обязательны для заполнения.' });
  }

  const submission = {
    id: Date.now(),
    name,
    email,
    telegram,
    role,
    motivation,
    createdAt: new Date().toISOString()
  };

  let submissions = [];
  try {
    if (fs.existsSync(submissionsFile)) {
      const raw = fs.readFileSync(submissionsFile, 'utf8');
      submissions = raw ? JSON.parse(raw) : [];
    }
  } catch (error) {
    console.error('Ошибка чтения файла заявок:', error);
  }

  submissions.push(submission);

  try {
    fs.writeFileSync(submissionsFile, JSON.stringify(submissions, null, 2), 'utf8');
  } catch (error) {
    console.error('Ошибка сохранения заявки:', error);
    return res.status(500).json({ error: 'Не удалось сохранить заявку. Попробуйте позже.' });
  }

  res.json({ success: true, message: 'Заявка успешно отправлена!' });
});

app.get('/submissions', (req, res) => {
  if (!fs.existsSync(submissionsFile)) {
    return res.json([]);
  }
  try {
    const raw = fs.readFileSync(submissionsFile, 'utf8');
    const submissions = raw ? JSON.parse(raw) : [];
    res.json(submissions);
  } catch (error) {
    console.error('Ошибка получения заявок:', error);
    res.status(500).json({ error: 'Не удалось загрузить заявки.' });
  }
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
