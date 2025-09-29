// Main application code for movie ratings visualization

// Global variables
let currentDataSource = 'imdb';
let currentData = movieData.imdb;
let genresChart, trendsChart;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set up data source toggle
    setupDataSourceToggle();
    
    // Initialize filters
    initializeFilters();
    
    // Create initial visualizations
    createGenresChart();
    createTrendsChart();
    
    // Display top movies
    displayTopMovies();
    
    // Set up search functionality
    setupSearchFunctionality();
    
    // Set up language filter
    setupLanguageFilter();
});

// Set up data source toggle functionality
function setupDataSourceToggle() {
    const radioButtons = document.querySelectorAll('input[name="data-source"]');
    radioButtons.forEach(button => {
        button.addEventListener('change', function() {
            currentDataSource = this.value;
            currentData = movieData[currentDataSource === 'imdb' ? 'imdb' : 'rottenTomatoes'];
            
            // Update all visualizations with new data source
            updateAllVisualizations();
        });
    });
}

// Set up language filter functionality
function setupLanguageFilter() {
    const languageFilter = document.getElementById('languageFilter');
    
    languageFilter.addEventListener('change', function() {
        // Update visualizations based on selected language
        updateAllVisualizations();
    });
}

// Function to filter movies by selected language
function getMoviesByLanguage() {
    const languageFilter = document.getElementById('languageFilter');
    const selectedLanguage = languageFilter.value;
    
    if (selectedLanguage === 'all') {
        return currentData;
    } else {
        // Only filter if language property exists
        return currentData.filter(movie => movie.language && movie.language === selectedLanguage);
    }
}
    
    // Initialize filter dropdowns
function initializeFilters() {
    // Populate genre filter
    const genreFilter = document.getElementById('genreFilter');
    const genres = getUniqueGenres(currentData);
    
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
    genreFilter.addEventListener('change', function() {
        updateTrendsChart();
    });
    
    // Populate year filters
    const yearRange = getYearsRange(currentData);
    const yearStart = document.getElementById('yearStart');
    const yearEnd = document.getElementById('yearEnd');
    
    for (let year = yearRange.min; year <= yearRange.max; year++) {
        const optionStart = document.createElement('option');
        optionStart.value = year;
        optionStart.textContent = year;
        yearStart.appendChild(optionStart);
        
        const optionEnd = document.createElement('option');
        optionEnd.value = year;
        optionEnd.textContent = year;
        yearEnd.appendChild(optionEnd);
    }
    
    // Set default values
    yearStart.value = yearRange.min;
    yearEnd.value = yearRange.max;
    
    // Add event listeners for year filters
    yearStart.addEventListener('change', updateTrendsChart);
    yearEnd.addEventListener('change', updateTrendsChart);
}

// Create the genres chart
function createGenresChart() {
    const ctx = document.getElementById('genresChart').getContext('2d');
    const genreData = getAverageRatingByGenre(currentData);
    
    const labels = genreData.map(item => item.genre);
    const data = genreData.map(item => item.averageRating);
    
    // Use different colors for IMDb vs Rotten Tomatoes
    const barColor = currentDataSource === 'imdb' ? 'rgba(245, 197, 24, 0.8)' : 'rgba(255, 0, 0, 0.8)';
    
    genresChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: `Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`,
                data: data,
                backgroundColor: barColor,
                borderColor: 'rgba(0, 0, 0, 0.2)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: currentDataSource === 'imdb' ? true : false,
                    max: currentDataSource === 'imdb' ? 10 : 100,
                    title: {
                        display: true,
                        text: 'Average Rating'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Genre'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: `Top Genres by Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`
                }
            }
        }
    });
}

// Create the trends chart
function createTrendsChart() {
    const ctx = document.getElementById('trendsChart').getContext('2d');
    const selectedGenre = document.getElementById('genreFilter').value;
    const yearStart = parseInt(document.getElementById('yearStart').value);
    const yearEnd = parseInt(document.getElementById('yearEnd').value);
    
    const trendsData = getAverageRatingByYear(currentData, selectedGenre)
        .filter(item => item.year >= yearStart && item.year <= yearEnd);
    
    const labels = trendsData.map(item => item.year);
    const data = trendsData.map(item => item.averageRating);
    
    // Use different colors for IMDb vs Rotten Tomatoes
    const lineColor = currentDataSource === 'imdb' ? 'rgba(245, 197, 24, 1)' : 'rgba(255, 0, 0, 1)';
    
    trendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: `Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`,
                data: data,
                borderColor: lineColor,
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: currentDataSource === 'imdb' ? true : false,
                    max: currentDataSource === 'imdb' ? 10 : 100,
                    title: {
                        display: true,
                        text: 'Average Rating'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: `Rating Trends Over Time ${selectedGenre !== 'all' ? '(' + selectedGenre + ')' : ''}`
                }
            }
        }
    });
}

// Update the genres chart with new data
function updateGenresChart() {
    const genreData = getAverageRatingByGenre(currentData);
    
    const labels = genreData.map(item => item.genre);
    const data = genreData.map(item => item.averageRating);
    
    // Use different colors for IMDb vs Rotten Tomatoes
    const barColor = currentDataSource === 'imdb' ? 'rgba(245, 197, 24, 0.8)' : 'rgba(255, 0, 0, 0.8)';
    
    genresChart.data.labels = labels;
    genresChart.data.datasets[0].data = data;
    genresChart.data.datasets[0].backgroundColor = barColor;
    genresChart.data.datasets[0].label = `Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`;
    
    genresChart.options.scales.y.max = currentDataSource === 'imdb' ? 10 : 100;
    genresChart.options.plugins.title.text = `Top Genres by Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`;
    
    genresChart.update();
}

// Update the trends chart with new data
function updateTrendsChart() {
    const selectedGenre = document.getElementById('genreFilter').value;
    const yearStart = parseInt(document.getElementById('yearStart').value);
    const yearEnd = parseInt(document.getElementById('yearEnd').value);
    
    const trendsData = getAverageRatingByYear(currentData, selectedGenre)
        .filter(item => item.year >= yearStart && item.year <= yearEnd);
    
    const labels = trendsData.map(item => item.year);
    const data = trendsData.map(item => item.averageRating);
    
    // Use different colors for IMDb vs Rotten Tomatoes
    const lineColor = currentDataSource === 'imdb' ? 'rgba(245, 197, 24, 1)' : 'rgba(255, 0, 0, 1)';
    
    trendsChart.data.labels = labels;
    trendsChart.data.datasets[0].data = data;
    trendsChart.data.datasets[0].borderColor = lineColor;
    trendsChart.data.datasets[0].label = `Average ${currentDataSource === 'imdb' ? 'IMDb' : 'Rotten Tomatoes'} Rating`;
    
    trendsChart.options.scales.y.max = currentDataSource === 'imdb' ? 10 : 100;
    trendsChart.options.plugins.title.text = `Rating Trends Over Time ${selectedGenre !== 'all' ? '(' + selectedGenre + ')' : ''}`;
    
    trendsChart.update();
}

// Display top rated movies
function displayTopMovies(data = null) {
    const moviesData = data || currentData;
    const topMoviesContainer = document.getElementById('topMovies');
    topMoviesContainer.innerHTML = '';
    
    const topMovies = getTopRatedMovies(moviesData, 8);
    
    topMovies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        // Create watch options HTML if available
        let watchOptionsHtml = '';
        if (movie.watchOn && movie.watchOn.length > 0) {
            watchOptionsHtml = '<div class="watch-options">';
            movie.watchOn.forEach(platform => {
                watchOptionsHtml += `<span class="watch-platform">${platform}</span>`;
            });
            watchOptionsHtml += '</div>';
        }
        
        movieCard.innerHTML = `
            <img class="movie-poster" src="${movie.poster}" alt="${movie.title}">
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-year">${movie.year}</div>
                <div class="movie-language">Language: ${movie.language || 'Not specified'}</div>
                <div class="movie-rating">${currentDataSource === 'imdb' ? movie.rating + '/10' : movie.rating + '%'}</div>
                ${watchOptionsHtml}
            </div>
        `;
        
        topMoviesContainer.appendChild(movieCard);
    });
}

// Update all visualizations when data source changes
function updateAllVisualizations() {
    // Get filtered data by language
    const filteredData = getMoviesByLanguage();
    
    updateGenresChart(filteredData);
    updateTrendsChart(filteredData);
    displayTopMovies(filteredData);
    
    // Clear any search results when switching data sources
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('movieSearch').value = '';
}

// Set up search functionality
function setupSearchFunctionality() {
    const searchInput = document.getElementById('movieSearch');
    const searchButton = document.getElementById('searchButton');
    const searchResults = document.getElementById('searchResults');
    const searchResultsGrid = document.getElementById('searchResultsGrid');
    
    // Function to perform search
    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (searchTerm.length < 2) {
            alert('Please enter at least 2 characters to search');
            return;
        }
        
        // Get language-filtered data first
        const languageFilteredData = getMoviesByLanguage();
        
        // Filter movies based on search term
        const results = languageFilteredData.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm) || 
            (movie.genre && movie.genre.toLowerCase().includes(searchTerm))
        );
        
        // Display results
        displaySearchResults(results);
        
        // Log for debugging
        console.log(`Search term: "${searchTerm}", Found ${results.length} results`);
    }
    
    // Add event listeners
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Function to display search results
function displaySearchResults(results) {
    // Clear previous results
    searchResultsGrid.innerHTML = '';
    
    if (results.length === 0) {
        searchResultsGrid.innerHTML = '<p>No movies found matching your search.</p>';
        searchResults.classList.remove('hidden');
        return;
    }
    
    // Create movie cards for each result
    results.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        // Create watch options HTML if available
        let watchOptionsHtml = '';
        if (movie.watchOn && movie.watchOn.length > 0) {
            watchOptionsHtml = '<div class="watch-options">';
            movie.watchOn.forEach(platform => {
                watchOptionsHtml += `<span class="watch-platform">${platform}</span>`;
            });
            watchOptionsHtml += '</div>';
        }
        
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-year">${movie.year} | ${movie.genre}</div>
                <div class="movie-language">Language: ${movie.language || 'Not specified'}</div>
                <div class="movie-rating">Rating: ${movie.rating.toFixed(1)}</div>
                ${watchOptionsHtml}
            </div>
        `;
        
        searchResultsGrid.appendChild(movieCard);
    });
    
    // Show search results section
    searchResults.classList.remove('hidden');
}
}