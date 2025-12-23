import { Router } from 'express';
import {getPrimaryDomains} from "../controllers/domains.controller";

const router = Router();

router.get('/', getPrimaryDomains);

export default router;