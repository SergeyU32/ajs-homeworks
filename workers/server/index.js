
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const posts = [
  {
    id: 1,
    title: 'Первая новость',
    content: 'Это пример новости, полученной с сервера.',
  },
  {
    id: 2,
    title: 'Вторая новость',
    content: 'Данные загружаются с задержкой, чтобы показать Skeleton.',
  },
  {
    id: 3,
    title: 'Третья новость',
    content: 'Статические ресурсы приложения доступны даже без интернета.',
  },
];

app.get('/api/posts', (req, res) => {
  setTimeout(() => {
    res.json(posts);
  }, 3000);
});

app.get('/', (req, res) => {
  res.send('Workers server is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
