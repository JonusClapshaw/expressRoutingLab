import { Router } from 'express';
import { getAllInfo, getAllLocations } from '../controllers/campusesController.js';
const router = Router();

router.get(["/about", "/info"], getAllInfo);
//router.get("/campuses", getAllCampus);
router.get("/locations", getAllLocations);

export default router;

