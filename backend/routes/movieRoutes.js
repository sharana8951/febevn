import express from 'express';
import {
  searchMovies,
  getMovieDetails,
} from '../controllers/movieController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/search', protect, searchMovies);
router.get('/:imdbID', protect, getMovieDetails);

export default router;
