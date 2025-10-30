const express = require('express');
const app = express();
const solicitudesRouter = require('./src/routes/solicitudes');

require('./src/config/database');

app.use(express.json());
app.use('/solicitudes', solicitudesRouter);

app.get('/', (req, res) => res.send('API de solicitudes ciudadano funcionando'));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
