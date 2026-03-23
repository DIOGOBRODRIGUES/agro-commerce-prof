import { Router } from 'express';
import type { Request, Response } from 'express';
 
const router = Router();
 
// Rota de teste
router.get('/', (req: Request, res: Response) => {
  res.json({  message: 'API Agro E-commerce 🚀',
    version: '1.0.0'  // Nova propriedade
     });
});
 
export { router };