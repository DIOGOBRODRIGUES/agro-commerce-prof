	import 'dotenv/config';
import { app } from './app.js';
 
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';
 
app.listen(PORT, () => {
  console.log(`🚀 Servidor [${ENV}] na porta ${PORT}`);
});