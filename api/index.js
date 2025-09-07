const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => res.json({ message: 'Hello from ci-cd-demo API' }));

if (require.main === module) {
  app.listen(port, () => console.log(`Server listening on ${port}`));
} else {
  module.exports = app; // for tests
}
