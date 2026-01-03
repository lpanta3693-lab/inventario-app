const productRoutes = require('./routes/productRoutes');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log('Error MongoDB:', err));

app.get('/', (req, res) => {
  res.send('API Inventario funcionando');
});

const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
