import { Router } from 'express';
import * as ctl from '../controllers/campusesController.js';
const router = Router();

router.get(["/about", "/info"], ctl.getAllInfo);
//router.get("/campuses", getAllCampus);
router.get("/locations", ctl.getAllLocations);
router.get("/id/:id", ctl.campusById);
router.get("/search", ctl.search);

export default router;

