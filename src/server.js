const app = require('./app');
const { sequelize } = require('./models');

const port = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB conectada ✅');
    app.listen(port, () => console.log(`API en http://localhost:${port}`));
  } catch (err) {
    console.error('Error DB:', err);
    process.exit(1);
  }
})();
