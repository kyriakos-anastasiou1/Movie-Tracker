const title = document.getElementById("title");
title.textContent = "My Movie Tracker";

let previousScreen = null;
let currentScreen = null;

const homeScreen = document.getElementById("home-screen");
const movieScreen = document.getElementById("movie-screen");
const seriesScreen = document.getElementById("series-screen");
const watchlistScreen = document.getElementById("watchlist-screen");
const detailsScreen = document.getElementById("movie-details-screen");
const screens = [
    homeScreen, movieScreen, seriesScreen, watchlistScreen, detailsScreen
];

const homeButton = document.getElementById("home-button");
const movieButton = document.getElementById("movie-button");
const seriesButton = document.getElementById("series-button");
const watchlistButton = document.getElementById("watchlist-button");
const backButton = document.getElementById("back-button");

const movieDetails = document.getElementById("movie-details");

homeButton.addEventListener("click", function () {
    showScreen(homeScreen);
});

movieButton.addEventListener("click", function () {
    showScreen(movieScreen);
});

seriesButton.addEventListener("click", function () {
    showScreen(seriesScreen);
});

watchlistButton.addEventListener("click", function () {
    showScreen(watchlistScreen);
});

backButton.addEventListener("click", function () {
    showScreen(previousScreen);
});

function showScreen(screenToShow) {
    for (let screen of screens) {
        screen.style.display = "none";
    }
    screenToShow.style.display = "block";
    previousScreen = currentScreen;
    currentScreen = screenToShow;
}


// -------------------DATA---------------------------
const movies = [
    {
        title: "Dead Poets Society",
        year: 1989,
        genre: "Comedy/Drama",
        image: "MovieImages/p11671_p_v8_ad.jpg",
        cast: "Ethan Hawke, Robin Williams",
        favorite_character: "Todd Anderson",
        rating: 9.5
    },
    {
        title: "The Outsiders",
        year: 1983,
        genre: "Drama/Crime",
        image: "MovieImages/p6875_p_v8_at.jpg",
        cast: "Thomas C Howell, Ralph Maccio",
        favorite_character: "Jhonny Cade",
        rating: 8.7
    },
    {
        title: "The Cure",
        year: 1989,
        genre: "Family/Drama",
        image: "MovieImages/MV5BOTkzNjI3MWUtM2RhYi00YzliLWI2YmUtMWM3MjVhZjgwOGE2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        cast: "Joseph Mazzello, Brad Renfro",
        favorite_character: "Dexter Peterson",
        rating: 9.0
    },
    {
        title: "The Adam Project",
        year: 2022,
        genre: "Science Fiction",
        image: "MovieImages/adam_project.jpg",
        cast: "Ryan Reynolds, Walker Scobell, Mark Ruffalo, Jennifer Garner",
        favorite_character: "Adam",
        rating: 8.4
    },
    {
        title: "Close",
        year: 2022,
        genre: "Drama",
        image: "MovieImages/close.jpg",
        cast: "Eden Dambrine, Gustav De Waele, Émilie Dequenne",
        favorite_character: "Remi",
        rating: 8.9
    },
    {
        title: "Monster",
        year: 2023,
        genre: "Drama",
        image: "MovieImages/monster.jpg",
        cast: "Sakura Andō, Eita Nagayama, Soya Kurokawa",
        favorite_character: "Minato",
        rating: 7.3
    },
    {
        title: "Bridge to Terabithia",
        year: 2007,
        genre: "Fantasy",
        image: "MovieImages/bridge_to_terabithia.jpg",
        cast: "Josh Hutcherson, AnnaSophia Robb, Zooey Deschanel",
        favorite_character: "Jess",
        rating: 8.2
    },
    {
        title: "Au Revoir les Enfants",
        year: 1987,
        genre: "Drama",
        image: "MovieImages/au_revoir_les_enfants.jpg",
        cast: "Gaspard Manesse, Raphaël Fejtö, Philippe Morier-Genoud",
        favorite_character: "Julien Quentin",
        rating: 8.6
    },
    {
        title: "Stand by Me",
        year: 1986,
        genre: "Drama",
        image: "MovieImages/standByMe.jpg",
        cast: "Wil Wheaton, River Phoenix, Corey Feldman, Jerry O'Connell",
        favorite_character: "Gordie Lachance",
        rating: 9.3
    },
    {
        title: "Running on Empty",
        year: 1988,
        genre: "Drama",
        image: "MovieImages/running-on-empty.webp",
        cast: "River Phoenix, Christine Lahti, Judd Hirsch, Martha Plimpton",
        favorite_character: "Danny Pope",
        rating: 8.8
    },
    {
        title: "The Perks of Being a Wallflower",
        year: 2012,
        genre: "Drama",
        image: "MovieImages/wallflower.jpg",
        cast: "Logan Lerman, Emma Watson, Ezra Miller",
        favorite_character: "Sam",
        rating: 8.3
    },
    {
        title: "Hadestown",
        year: 2024,
        genre: "Musical",
        image: "MovieImages/hadestown.webp",
        cast: "Jack Wolfe, Grace Hodgett Young, Zachary James",
        favorite_character: "Orpheus",
        rating: 9.1
    },
    {
        title: "Next to Normal",
        year: 2024,
        genre: "Musical",
        image: "MovieImages/next_to_normal.jpg",
        cast: "Caissie Levy, Jack Wolfe, Eleanor Worthington-Cox",
        favorite_character: "Gabe Goodman",
        rating: 9.9
    },
    {
        title: "The Magician's Elephant",
        year: 2023,
        genre: "Animation",
        image: "MovieImages/the_magicians_elephant.webp",
        cast: "Noah Jupe, Mandy Patinkin, Brian Tyree Henry, Jack Wolfe",
        favorite_character: "Peter Austus Duchene",
        rating: 7.9
    },
    {
        title: "Into the Woods",
        year: 2014,
        genre: "Musical",
        image: "MovieImages/into_the_woods.jpg",
        cast: "Anna Kendrick, Meryl Streep, James Corden, Chris Pine",
        favorite_character: "Cinderella",
        rating: 8.6
    },
    {
        title: "tick, tick... BOOM!",
        year: 2021,
        genre: "Musical",
        image: "MovieImages/tick_tick_boom.jpg",
        cast: "Andrew Garfield, Alexandra Shipp, Robin de Jesús",
        favorite_character: "Susan Wilson",
        rating: 8.2
    },
    {
        title: "The 5th Wave",
        year: 2016,
        genre: "Science Fiction",
        image: "MovieImages/the_5th_wave.jpg",
        cast: "Chloë Grace Moretz, Alex Roe, Nick Robinson",
        favorite_character: "Ben Parish",
        rating: 8.5
    },
    {
        title: "Project Hail Mary",
        year: 2026,
        genre: "Science Fiction",
        image: "MovieImages/project_hail_mary.jpg",
        cast: "Ryan Gosling, Sandra Hüller, Jonathan Aris",
        favorite_character: "Rocky",
        rating: 8.4
    },
    {
        title: "Voicemails for Isabelle",
        year: 2026,
        genre: "Romance",
        image: "MovieImages/voicemails_for_isabelle.jpg",
        cast: "Zoey Deutch, Nick Robinson, Harry Shum Jr.",
        favorite_character: "Wes",
        rating: 8.3
    },
    {
        title: "The Fault in Our Stars",
        year: 2014,
        genre: "Romance",
        image: "MovieImages/the_fault_in_our_stars.jpg",
        cast: "Shailene Woodley, Ansel Elgort, Nat Wolff",
        favorite_character: "Augustus Waters",
        rating: 8.9
    },
    {
        title: "500 Days of Summer",
        year: 2009,
        genre: "Romance",
        image: "MovieImages/500_days_of_summer.jpg",
        cast: "Joseph Gordon-Levitt, Zooey Deschanel, Geoffrey Arend",
        favorite_character: "Summer",
        rating: 7.8
    },
    {
        title: "Billy Elliot",
        year: 2000,
        genre: "Drama",
        image: "MovieImages/billy_elliot.jpg",
        cast: "Jamie Bell, Julie Walters, Gary Lewis",
        favorite_character: "Billy Elliot",
        rating: 8.4
    },
    {
        title: "We Bought a Zoo",
        year: 2011,
        genre: "Drama",
        image: "MovieImages/we_bought_a_zoo.jpg",
        cast: "Matt Damon, Scarlett Johansson, Thomas Haden Church",
        favorite_character: "Dylan Mee",
        rating: 8.1
    },
    {
        title: "Flipped",
        year: 2010,
        genre: "Romance",
        image: "MovieImages/flipped.png",
        cast: "Madeline Carroll, Callan McAuliffe, Rebecca De Mornay",
        favorite_character: "Bryce Loski",
        rating: 8.5
    },
    {
        title: "The Hunger Games: The Ballad of Songbirds & Snakes",
        year: 2023,
        genre: "Adventure",
        image: "MovieImages/ballad_of_songbirds_and_snakes.jpg",
        cast: "Tom Blyth, Rachel Zegler, Peter Dinklage, Viola Davis",
        favorite_character: "Lucy Gray Baird",
        rating: 8.7
    },
    {
        title: "The Hunger Games: Mockingjay - Part 1",
        year: 2014,
        genre: "Adventure",
        image: "MovieImages/mockingjay_part_1.jpg",
        cast: "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson",
        favorite_character: "Finnick Odair",
        rating: 8.1
    },
    {
        title: "The Hunger Games: Mockingjay - Part 2",
        year: 2015,
        genre: "Adventure",
        image: "MovieImages/mockingjay_part_2.jpg",
        cast: "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson",
        favorite_character: "Finnick Odair",
        rating: 7.9
    },
    {
        title: "The Hunger Games: Catching Fire",
        year: 2013,
        genre: "Adventure",
        image: "MovieImages/catching_fire.jpg",
        cast: "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Sam Claflin",
        favorite_character: "Finnick Odair",
        rating: 9.3
    },
    {
        title: "The Hunger Games",
        year: 2012,
        genre: "Adventure",
        image: "MovieImages/the_hunger_games.jpg",
        cast: "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson",
        favorite_character: "Peeta Mellark",
        rating: 9.1
    },
    {
        title: "Now You See Me: Now You Don't",
        year: 2025,
        genre: "Mystery",
        image: "MovieImages/now_you_see_me_now_you_dont.jpg",
        cast: "Jesse Eisenberg, Woody Harrelson, Dave Franco, Isla Fisher, Justice Smith",
        favorite_character: "Henley Reeves",
        rating: 8.0
    },
    {
        title: "The Maze Runner",
        year: 2014,
        genre: "Science Fiction",
        image: "MovieImages/the_maze_runner.jpg",
        cast: "Dylan O'Brien, Thomas Brodie-Sangster, Kaya Scodelario, Will Poulter",
        favorite_character: "Newt",
        rating: 9.0
    },
    {
        title: "Maze Runner: The Scorch Trials",
        year: 2015,
        genre: "Science Fiction",
        image: "MovieImages/the_scorch_trials.jpg",
        cast: "Dylan O'Brien, Thomas Brodie-Sangster, Kaya Scodelario, Giancarlo Esposito",
        favorite_character: "Newt",
        rating: 8.6
    },
    {
        title: "Maze Runner: The Death Cure",
        year: 2018,
        genre: "Science Fiction",
        image: "MovieImages/the_death_cure.jpg",
        cast: "Dylan O'Brien, Thomas Brodie-Sangster, Kaya Scodelario, Ki Hong Lee",
        favorite_character: "Newt",
        rating: 8.8
    },
    {
        title: "Jet Boy",
        year: 2001,
        genre: "Drama",
        image: "MovieImages/jet_boy.jpg",
        cast: "Branden Nadon, Art Hindle, Brian Paul",
        favorite_character: "Nathan",
        rating: 8.7
    },
    {
        title: "Me Before You",
        year: 2016,
        genre: "Romance",
        image: "MovieImages/me_before_you.jpg",
        cast: "Emilia Clarke, Sam Claflin, Janet McTeer",
        favorite_character: "Louisa Clark",
        rating: 7.8
    },
    {
        title: "Sneakers",
        year: 1992,
        genre: "Thriller",
        image: "MovieImages/sneakers.jpg",
        cast: "Robert Redford, Sidney Poitier, River Phoenix, Dan Aykroyd",
        favorite_character: "Carl Arbogast",
        rating: 7.7
    },
    {
        title: "Back to the Future",
        year: 1985,
        genre: "Science Fiction",
        image: "MovieImages/back_to_the_future.jpg",
        cast: "Michael J. Fox, Christopher Lloyd, Lea Thompson, Crispin Glover",
        favorite_character: "Marty McFly",
        rating: 7.9
    },
    {
        title: "Ferris Bueller's Day Off",
        year: 1986,
        genre: "Comedy",
        image: "MovieImages/ferris_buellers_day_off.jpg",
        cast: "Matthew Broderick, Alan Ruck, Mia Sara, Jeffrey Jones",
        favorite_character: "Cameron Frye",
        rating: 8.1
    },
    {
        title: "Sixteen Candles",
        year: 1984,
        genre: "Comedy",
        image: "MovieImages/sixteen_candles.jpg",
        cast: "Molly Ringwald, Anthony Michael Hall, Michael Schoeffling",
        favorite_character: "The Geek",
        rating: 7.3
    },
    {
        title: "The Karate Kid",
        year: 1984,
        genre: "Drama",
        image: "MovieImages/the_karate_kid.jpg",
        cast: "Ralph Macchio, Pat Morita, Elisabeth Shue",
        favorite_character: "Daniel LaRusso",
        rating: 8.8
    },
    {
        title: "The Karate Kid Part II",
        year: 1986,
        genre: "Drama",
        image: "MovieImages/the_karate_kid_part_2.webp",
        cast: "Ralph Macchio, Pat Morita, Danny Kamekona",
        favorite_character: "Daniel LaRusso",
        rating: 8.6
    },
    {
        title: "The Karate Kid Part III",
        year: 1989,
        genre: "Drama",
        image: "MovieImages/the_karate_kid_part_3.jpg",
        cast: "Ralph Macchio, Pat Morita, Thomas Ian Griffith",
        favorite_character: "Daniel LaRusso",
        rating: 8.4
    },
    {
        title: "Good Will Hunting",
        year: 1997,
        genre: "Drama",
        image: "MovieImages/good_will_hunting.png",
        cast: "Matt Damon, Robin Williams, Ben Affleck, Minnie Driver",
        favorite_character: "Sean Maguire",
        rating: 8.8
    },
    {
        title: "The Breakfast Club",
        year: 1985,
        genre: "Comedy",
        image: "MovieImages/the_breakfast_club.jpg",
        cast: "Emilio Estevez, Molly Ringwald, Judd Nelson, Anthony Michael Hall, Ally Sheedy",
        favorite_character: "Brian Johnson",
        rating: 8.9
    },
    {
        title: "A Night in the Life of Jimmy Reardon",
        year: 1988,
        genre: "Drama",
        image: "MovieImages/a_night_in_the_life_of_jimmy_reardon.jpg",
        cast: "River Phoenix, Ann Magnuson, Meredith Salenger, Matthew Perry",
        favorite_character: "Jimmy Reardon",
        rating: 6.3
    }

];

const series = [
    {
        title: "SKAM",
        year: 2015,
        genre: "Drama",
        image: "MovieImages/SKAM.jpg",
        cast: "Tarjei Sandvick Moe, Josephine Fridda Pettersen",
        favorite_character: "Isak Valtersen",
        rating: 9.8

    },
    {
        title: "Adolescence",
        year: 2025,
        genre: "Crime",
        image: "MovieImages/Adolescence.jpg",
        cast: "Owen Cooper, Stephen Graham",
        favorite_character: "Jamie Miller",
        rating: 8.8
    },
    {
        title: "The Artful Dodger",
        year: 2023,
        genre: "Drama",
        image: "MovieImages/The_Artful_Dodger.jpg",
        cast: "Thomas Brodie-Sangster, Maia Mitchell",
        favorite_character: "Belle Fox",
        rating: 9.6
    },
    {
        title: "Shadow and Bone",
        year: 2021,
        genre: "Fantasy",
        image: "MovieImages/shadow_and_bone.jpg",
        cast: "Jessie Mei Li, Ben Barnes, Archie Renaux",
        favorite_character: "Wylan Van Eck",
        rating: 8.2
    },
    {
        title: "The Summer I Turned Pretty",
        year: 2022,
        genre: "Drama",
        image: "MovieImages/the_summer_i_turned_pretty.jpg",
        cast: "Lola Tung, Christopher Briney, Gavin Casalegno",
        favorite_character: "Conrad Fisher",
        rating: 8.5
    },
    {
        title: "wtFOCK",
        year: 2018,
        genre: "Drama",
        image: "MovieImages/wtfock.jpg",
        cast: "Veerle Dejaeger, Willem Herbots, Nathan Bouts",
        favorite_character: "Robbe IJzermans",
        rating: 8.7
    },

    {
        title: "SKAM France",
        year: 2018,
        genre: "Drama",
        image: "MovieImages/skam_france.jpg",
        cast: "Philippine Stindel, Axel Auriant, Lula Cotton-Frapier",
        favorite_character: "Eliott Demaury",
        rating: 8.2
    },
    {
        title: "Arcane",
        year: 2021,
        genre: "Animation",
        image: "MovieImages/arcane.jpg",
        cast: "Hailee Steinfeld, Ella Purnell, Kevin Alejandro",
        favorite_character: "Jinx",
        rating: 9.1
    },
    {
        title: "Once Upon a Time",
        year: 2011,
        genre: "Fantasy",
        image: "MovieImages/once_upon_a_time.jpg",
        cast: "Jennifer Morrison, Ginnifer Goodwin, Lana Parrilla, Josh Dallas",
        favorite_character: "Peter Pan",
        rating: 8.6
    }
];

const watchlist = [
    {
        title: "Sunrise of the Reaping",
        year: 2026,
        genre: "Adventure",
        image: "MovieImages/sotr.jpg",
        cast: "Joseph Zada, Mckenna Grace",
        favorite_character: "?",
        rating: "?"
    },
    {
        title: "Avengers: Doomsday",
        year: 2026,
        genre: "Sci-fi/Action",
        image: "MovieImages/doomsday.jpg",
        cast: "Robert Downey jr., Chris Hemsworth",
        favorite_character: "?",
        rating: "?"
    },
    {
        title: "Thunderbolts*",
        year: 2025,
        genre: "Action/Sci-fi",
        image: "MovieImages/thunderbolts.webp",
        cast: "Florence Pugh, Lewis Pullman",
        favorite_character: "?",
        rating: "?"
    }
];
//----------------END DATA--------------------------

const movieContainer = document.getElementById("movie-container");
render(movieContainer, movies, "movies");

const seriesContainer = document.getElementById("series-container");
render(seriesContainer, series, "series");



const watchlistContainer = document.getElementById("watchlist-container");
render(watchlistContainer, watchlist, "watchlist");

const homeContainer = document.getElementById("home-container");
let homeHTLM = "";
homeHTML = `
    <h2>Satistics</h2>
    <p>🎬 ${movies.length} Movies</p>
    <p>📺 ${series.length} Series</p>
    <p>⭐ ${average_rating(movies).toFixed(2)} Average Movie rating </p>
    <p>⭐ ${average_rating(series).toFixed(2)} Average Series rating </p>
    <p>❤️ Favorite Movie: ${favorite(movies).title}, with rating: ${favorite(movies).rating}</p>
    <p>❤️ Favorite Movie: ${favorite(series).title}, with rating: ${favorite(series).rating}</p>
`;
homeContainer.innerHTML = homeHTML;



function render(container, items, type) {
    let movieHTML = "";
    for (let movie of items) {
        movieHTML += `
        <div class="movie-card" onclick="showDetails('${movie.title}', '${type}') ">
            <img src=${movie.image}>
            <h2>${movie.title}</h2>
            <p class="movie-info">${movie.year} ~ ${movie.genre}</p>
        </div>
    `;
    }
    container.innerHTML = movieHTML;
}

function showDetails(title, type) {
    showScreen(detailsScreen);
    backButton.style.display = "block";
    const data = {
        movies: movies,
        series: series,
        watchlist: watchlist
    };
    let selectedMovie = data[type].find(
        function (movie) {
            return movie.title === title;
        }
    );
    movieDetails.innerHTML = `
        <h1>${selectedMovie.title}</h1>
        <div class="inDetails">
        <img id=imageDetails src=${selectedMovie.image}>
        <div>
        <p>Year: ${selectedMovie.year}</p>
        <p>Genre: ${selectedMovie.genre}</p>
        <p>Cast: ${selectedMovie.cast}</p>
        <p>My favorite character: ${selectedMovie.favorite_character}</p>
        <p>My rating: ${selectedMovie.rating}</p>
        </div>
        </div>
        `;
}

function average_rating(items) {
    let avg = 0;
    for (let movie of items) {
        avg += movie.rating;
    }
    avg = avg / items.length;
    return avg;
}

function favorite(items) {
    let max = 0;
    let maxName;
    for (let movie of items) {
        if (max < movie.rating) {
            maxName = movie.title;
            max = movie.rating;
        }
    }
    return {
        title: maxName,
        rating: max
    };

}