// Sample movie data for visualization
const movieData = {
    imdb: [
        { id: 1, title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Amazon Prime", "HBO Max"] },
        { id: 2, title: "The Godfather", year: 1972, rating: 9.2, genre: "Crime", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Paramount+"] },
        { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action", poster: "movie-placeholder.svg", language: "English", watchOn: ["HBO Max", "Amazon Prime"] },
        { id: 4, title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "Crime", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Hulu"] },
        { id: 5, title: "Fight Club", year: 1999, rating: 8.8, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Hulu", "Disney+"] },
        { id: 6, title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "HBO Max"] },
        { id: 7, title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["HBO Max", "Hulu"] },
        { id: 8, title: "Goodfellas", year: 1990, rating: 8.7, genre: "Crime", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Amazon Prime"] },
        { id: 9, title: "The Silence of the Lambs", year: 1991, rating: 8.6, genre: "Thriller", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Hulu"] },
        { id: 10, title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["Paramount+", "Amazon Prime"] },
        { id: 11, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, rating: 8.8, genre: "Fantasy", poster: "movie-placeholder.svg", language: "English", watchOn: ["HBO Max", "Amazon Prime"] },
        { id: 12, title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Paramount+"] },
        { id: 13, title: "The Departed", year: 2006, rating: 8.5, genre: "Crime", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "HBO Max"] },
        { id: 14, title: "Gladiator", year: 2000, rating: 8.5, genre: "Action", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Paramount+"] },
        { id: 15, title: "The Prestige", year: 2006, rating: 8.5, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Disney+", "HBO Max"] },
        { id: 16, title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation", poster: "movie-placeholder.svg", language: "English", watchOn: ["Disney+"] },
        { id: 17, title: "Alien", year: 1979, rating: 8.4, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["Hulu", "Disney+"] },
        { id: 18, title: "Parasite", year: 2019, rating: 8.6, genre: "Thriller", poster: "movie-placeholder.svg", language: "Korean", watchOn: ["Hulu", "Amazon Prime"] },
        { id: 19, title: "Joker", year: 2019, rating: 8.4, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["HBO Max", "Amazon Prime"] },
        { id: 20, title: "Whiplash", year: 2014, rating: 8.5, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix", "Hulu"] },
        { id: 21, title: "The Avengers", year: 2012, rating: 8.0, genre: "Action", poster: "movie-placeholder.svg" },
        { id: 22, title: "Jurassic Park", year: 1993, rating: 8.1, genre: "Adventure", poster: "movie-placeholder.svg" },
        { id: 23, title: "Titanic", year: 1997, rating: 7.8, genre: "Romance", poster: "movie-placeholder.svg" },
        { id: 24, title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 25, title: "The Social Network", year: 2010, rating: 7.7, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 26, title: "Baahubali: The Beginning", year: 2015, rating: 8.1, genre: "Action", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Netflix", "Disney+"] },
        { id: 27, title: "RRR", year: 2022, rating: 8.7, genre: "Action", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Netflix", "ZEE5"] },
        { id: 28, title: "Arjun Reddy", year: 2017, rating: 8.0, genre: "Drama", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Amazon Prime", "Netflix"] },
        { id: 29, title: "Dangal", year: 2016, rating: 8.4, genre: "Sports", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Amazon Prime"] },
        { id: 30, title: "3 Idiots", year: 2009, rating: 8.4, genre: "Comedy", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Amazon Prime"] },
        { id: 31, title: "Lagaan", year: 2001, rating: 8.1, genre: "Drama", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Disney+"] },
        { id: 32, title: "Vanilla Sky", year: 2001, rating: 6.9, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["Amazon Prime", "Paramount+"] },
        { id: 33, title: "Extraction", year: 2020, rating: 6.7, genre: "Action", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix"], streamingExclusive: "Netflix" },
        { id: 34, title: "The Irishman", year: 2019, rating: 7.8, genre: "Crime", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix"], streamingExclusive: "Netflix" },
        { id: 35, title: "Roma", year: 2018, rating: 7.7, genre: "Drama", poster: "movie-placeholder.svg", language: "Spanish", watchOn: ["Netflix"], streamingExclusive: "Netflix" },
        { id: 36, title: "The Trial of the Chicago 7", year: 2020, rating: 7.8, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Netflix"], streamingExclusive: "Netflix" },
        { id: 37, title: "The Tomorrow War", year: 2021, rating: 6.6, genre: "Sci-Fi", poster: "movie-placeholder.svg", language: "English", watchOn: ["Amazon Prime"], streamingExclusive: "Amazon Prime" },
        { id: 38, title: "Borat Subsequent Moviefilm", year: 2020, rating: 6.6, genre: "Comedy", poster: "movie-placeholder.svg", language: "English", watchOn: ["Amazon Prime"], streamingExclusive: "Amazon Prime" },
        { id: 39, title: "The Big Sick", year: 2017, rating: 7.5, genre: "Romance", poster: "movie-placeholder.svg", language: "English", watchOn: ["Amazon Prime"], streamingExclusive: "Amazon Prime" },
        { id: 40, title: "Manchester by the Sea", year: 2016, rating: 7.8, genre: "Drama", poster: "movie-placeholder.svg", language: "English", watchOn: ["Amazon Prime"], streamingExclusive: "Amazon Prime" }
    ],
    rottenTomatoes: [
        { id: 1, title: "The Shawshank Redemption", year: 1994, rating: 91, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 2, title: "The Godfather", year: 1972, rating: 98, genre: "Crime", poster: "movie-placeholder.svg" },
        { id: 3, title: "The Dark Knight", year: 2008, rating: 94, genre: "Action", poster: "movie-placeholder.svg" },
        { id: 4, title: "Pulp Fiction", year: 1994, rating: 92, genre: "Crime", poster: "movie-placeholder.svg" },
        { id: 5, title: "Fight Club", year: 1999, rating: 79, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 6, title: "Inception", year: 2010, rating: 87, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 7, title: "The Matrix", year: 1999, rating: 88, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 8, title: "Goodfellas", year: 1990, rating: 96, genre: "Crime", poster: "movie-placeholder.svg" },
        { id: 9, title: "The Silence of the Lambs", year: 1991, rating: 95, genre: "Thriller", poster: "movie-placeholder.svg" },
        { id: 10, title: "Interstellar", year: 2014, rating: 72, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 11, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, rating: 91, genre: "Fantasy", poster: "movie-placeholder.svg" },
        { id: 12, title: "Forrest Gump", year: 1994, rating: 71, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 13, title: "The Departed", year: 2006, rating: 90, genre: "Crime", poster: "movie-placeholder.svg" },
        { id: 14, title: "Gladiator", year: 2000, rating: 77, genre: "Action", poster: "movie-placeholder.svg" },
        { id: 15, title: "The Prestige", year: 2006, rating: 76, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 16, title: "The Lion King", year: 1994, rating: 93, genre: "Animation", poster: "movie-placeholder.svg" },
        { id: 17, title: "Alien", year: 1979, rating: 98, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 18, title: "Parasite", year: 2019, rating: 99, genre: "Thriller", poster: "movie-placeholder.svg" },
        { id: 19, title: "Joker", year: 2019, rating: 68, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 20, title: "Whiplash", year: 2014, rating: 94, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 21, title: "The Avengers", year: 2012, rating: 91, genre: "Action", poster: "movie-placeholder.svg" },
        { id: 22, title: "Jurassic Park", year: 1993, rating: 92, genre: "Adventure", poster: "movie-placeholder.svg" },
        { id: 23, title: "Titanic", year: 1997, rating: 89, genre: "Romance", poster: "movie-placeholder.svg" },
        { id: 24, title: "Avatar", year: 2009, rating: 82, genre: "Sci-Fi", poster: "movie-placeholder.svg" },
        { id: 25, title: "The Social Network", year: 2010, rating: 96, genre: "Drama", poster: "movie-placeholder.svg" },
        { id: 26, title: "Baahubali: The Beginning", year: 2015, rating: 87, genre: "Action", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Netflix", "Disney+"] },
        { id: 27, title: "RRR", year: 2022, rating: 95, genre: "Action", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Netflix", "ZEE5"] },
        { id: 28, title: "Arjun Reddy", year: 2017, rating: 78, genre: "Drama", poster: "movie-placeholder.svg", language: "Telugu", watchOn: ["Amazon Prime", "Netflix"] },
        { id: 29, title: "Dangal", year: 2016, rating: 88, genre: "Sports", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Amazon Prime"] },
        { id: 30, title: "3 Idiots", year: 2009, rating: 91, genre: "Comedy", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Amazon Prime"] },
        { id: 31, title: "Lagaan", year: 2001, rating: 95, genre: "Drama", poster: "movie-placeholder.svg", language: "Hindi", watchOn: ["Netflix", "Disney+"] }
    ]
};

// Helper function to get years range from the dataset
function getYearsRange(data) {
    const years = data.map(movie => movie.year);
    return {
        min: Math.min(...years),
        max: Math.max(...years)
    };
}

// Helper function to get all unique genres from the dataset
function getUniqueGenres(data) {
    return [...new Set(data.map(movie => movie.genre))];
}

// Helper function to calculate average rating by genre
function getAverageRatingByGenre(data) {
    const genreRatings = {};
    const genreCounts = {};
    
    data.forEach(movie => {
        if (!genreRatings[movie.genre]) {
            genreRatings[movie.genre] = 0;
            genreCounts[movie.genre] = 0;
        }
        genreRatings[movie.genre] += movie.rating;
        genreCounts[movie.genre]++;
    });
    
    const result = [];
    for (const genre in genreRatings) {
        result.push({
            genre,
            averageRating: genreRatings[genre] / genreCounts[genre]
        });
    }
    
    return result.sort((a, b) => b.averageRating - a.averageRating);
}

// Helper function to calculate average rating by year
function getAverageRatingByYear(data, selectedGenre = 'all') {
    const yearRatings = {};
    const yearCounts = {};
    
    data.forEach(movie => {
        if (selectedGenre === 'all' || movie.genre === selectedGenre) {
            if (!yearRatings[movie.year]) {
                yearRatings[movie.year] = 0;
                yearCounts[movie.year] = 0;
            }
            yearRatings[movie.year] += movie.rating;
            yearCounts[movie.year]++;
        }
    });
    
    const result = [];
    for (const year in yearRatings) {
        result.push({
            year: parseInt(year),
            averageRating: yearRatings[year] / yearCounts[year]
        });
    }
    
    return result.sort((a, b) => a.year - b.year);
}

// Helper function to get top rated movies
function getTopRatedMovies(data, limit = 10) {
    return [...data].sort((a, b) => b.rating - a.rating).slice(0, limit);
}