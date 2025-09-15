const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: "8.8",
      poster: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
      plot: "A thief who enters the dreams of others to steal secrets must plant an idea into someone's mind."
    },
    {
      id: 2,
      title: "Interstellar",
      year: 2014,
      rating: "8.6",
      poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg",
      plot: "A team of explorers travels through a wormhole in space to ensure humanity's survival."
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      rating: "9.0",
      poster: "https://play-lh.googleusercontent.com/auIs5tjWlLYaFPGClZOJ7m5YVbnX6uBvz0X02r8TkwFKdzE53ww2MqWSS9gU0YNqoYwvpg",
      plot: "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos."
    },
    {
      id: 4,
      title: "The Matrix",
      year: 1999,
      rating: "8.7",
      poster: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg",
      plot: "A hacker discovers the shocking truth about his reality and his role in the war against its controllers."
    },
    {
      id: 5,
      title: "Avengers: Endgame",
      year: 2019,
      rating: "8.4",
      poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
      plot: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe."
    },
    {
      id: 6,
      title: "Titanic",
      year: 1997,
      rating: "7.9",
      poster: "https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_.jpg",
      plot: "A young couple from different social classes fall in love aboard the ill-fated RMS Titanic."
    },
    {
      id: 7,
      title: "Gladiator",
      year: 2000,
      rating: "8.5",
      poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24674_p_v13_bc.jpg",
      plot: "A betrayed Roman general fights his way back to justice against the corrupt emperor."
    },
    {
      id: 8,
      title: "Forrest Gump",
      year: 1994,
      rating: "8.8",
      poster: "https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_.jpg",
      plot: "The life journey of a man with a low IQ who influences historical events in surprising ways."
    },
    {
      id: 9,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: "9.3",
      poster: "https://m.media-amazon.com/images/I/51NiGlapXlL.jpg",
      plot: "Two imprisoned men form a deep friendship and find redemption through acts of decency."
    },
    {
      id: 10,
      title: "The Godfather",
      year: 1972,
      rating: "9.2",
      poster: "https://m.media-amazon.com/images/I/41+eK8zBwQL.jpg",
      plot: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son."
    },
    {
      id: 11,
      title: "Pulp Fiction",
      year: 1994,
      rating: "8.9",
      poster: "https://static.thcdn.com/images/large/original//productimg/1600/1600/13988562-6465000849537058.jpg",
      plot: "The lives of two mob hitmen, a boxer, and others intertwine in a series of violent events."
    },
    {
      id: 12,
      title: "Fight Club",
      year: 1999,
      rating: "8.8",
      poster: "https://m.media-amazon.com/images/I/51v5ZpFyaFL.jpg",
      plot: "An insomniac office worker and a soap maker form an underground fight club."
    },
    {
      id: 13,
      title: "The Lord of the Rings: The Fellowship of the Ring",
      year: 2001,
      rating: "8.8",
      poster: "https://m.media-amazon.com/images/I/51Qvs9i5a%2BL.jpg",
      plot: "A hobbit and his companions set out to destroy a powerful ring before it falls into evil hands."
    },
    {
      id: 14,
      title: "The Lion King",
      year: 1994,
      rating: "8.5",
      poster: "https://m.media-amazon.com/images/I/51UdiBUkerL.jpg",
      plot: "A lion cub prince flees his kingdom only to learn the true meaning of responsibility and bravery."
    },
    {
      id: 15,
      title: "Star Wars: Episode IV - A New Hope",
      year: 1977,
      rating: "8.6",
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZgTHQPVLK0sDf37ztK7c_Nqx22XnHNawbug&s",
      plot: "Luke Skywalker joins forces with allies to save Princess Leia and defeat the Empire."
    },
    {
      id: 16,
      title: "Harry Potter and the Sorcerer's Stone",
      year: 2001,
      rating: "7.6",
      poster: "https://m.media-amazon.com/images/I/51UoqRAxwEL.jpg",
      plot: "A young boy discovers he is a wizard and attends a magical school called Hogwarts."
    }
  ];
  
  export default movies;
  