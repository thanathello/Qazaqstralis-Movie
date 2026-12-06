const homeButton = document.getElementById('home-btn' );
const moviesButton = document.getElementById('my-movies-btn' );
const searchScreen = document.getElementById('search-screen' );
const movieScreen = document.getElementById('movies-screen' );

moviesButton.addEventListener('click', (e) => {
    moviesButton.classList.add('active');
    movieScreen.classList.remove('hidden');
    searchScreen.classList.add('hidden');
});

homeButton.addEventListener('click', (e) => {
    searchScreen.classList.remove('hidden');
    movieScreen.classList.add('hidden');
    moviesButton.classList.remove('active');
})

const members = [
    'Танат',
    'Данияр',
    'Серик'
];

const movies = [
    {
    imdbId: 'tt0395169',
    title: 'Отель Руанда',
    year: 2004,
    imdbRating:  8.1,
    poster: 'images/ruanda.jpg',
    status: 'Просмотрено',
    ratings: {
        'Танат': 9.5,
        'Данияр': 9.5,
        'Серик': null
    }
},
    {
        imdbId: 'tt6723592',
        title: 'Довод',
        year: 2020,
        imdbRating:  7.3,
        poster: 'dovod.jpg',
        status: 'Просмотрено',
        ratings: {
            'Танат': 7.5,
            'Данияр': 4,
            'Серик': null
        }
    }
];

function getRatingClass(score) {
    if (score === null || score === undefined || score=== '—' || score < 7) {
        return 'rating-gray';
    } else if (score >= 8) {
        return 'rating-green';
    } else {
        return 'rating-yellow';
    }
}

function calculateAverage(ratings) {
    const values = Object.values(ratings).filter(val => typeof val === 'number');
    return values.length ? (values.reduce((acc, n) => acc + n, 0) / values.length).toFixed(1) : '—';
}