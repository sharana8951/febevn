import axios from 'axios';

// @desc    Search movies
// @route   GET /api/movies/search
// @access  Private
export const searchMovies = async (req, res, next) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a movie title',
      });
    }

    const response = await axios.get(process.env.OMDB_BASE_URL, {
      params: {
        apikey: process.env.OMDB_API_KEY,
        s: title,
      },
    });

    if (response.data.Response === 'False') {
      return res.status(404).json({
        success: false,
        message: response.data.Error || 'Movies not found',
      });
    }

    res.status(200).json({
      success: true,
      count: response.data.Search.length,
      data: response.data.Search,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get movie details by IMDB ID
// @route   GET /api/movies/:imdbID
// @access  Private
export const getMovieDetails = async (req, res, next) => {
  try {
    const { imdbID } = req.params;

    if (!imdbID) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid IMDB ID',
      });
    }

    const response = await axios.get(process.env.OMDB_BASE_URL, {
      params: {
        apikey: process.env.OMDB_API_KEY,
        i: imdbID,
      },
    });

    if (response.data.Response === 'False') {
      return res.status(404).json({
        success: false,
        message: response.data.Error || 'Movie not found',
      });
    }

    res.status(200).json({
      success: true,
      data: response.data,
    });
  } catch (error) {
    next(error);
  }
};
