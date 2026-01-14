// Ejercicio 1
const sumar = (a = 10, b = 5) => {
  console.log(a + b);
};

sumar();   // Output 15     
sumar(20);    // Output 25 
sumar(20, 30);  // Output 50 

// Ejercicio 2.1

const game = {title: 'The last us 2', gender: ['action', 'zombie', 'survival'], year: 2020};

const {title,gender,year} = game;
console.log(title, gender, year); // Output: The last us 2 ['action', 'zombie', 'survival'] 2020

//Ejercicio 2.2

const fruits = ['Banana', 'Strawberry', 'Orange'];

const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1, fruit2, fruit3); // Output: Banana Strawberry Orange

// Ejercicio 2.3

const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'}
};

const {race,name} = animalFunction();
console.log(name); // Output: Bengal Tiger
console.log(race); // Output: Tiger

// Ejercicio 2.4

const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] }
const {name: carName, itv: [itv1, itv2, itv3]} = car;
console.log(carName); // Output: Mazda 6
console.log(itv1, itv2, itv3); // Output: 2015 2011 2020

// Ejercicio 3.1

const pointsList = [32, 54, 21, 64, 75, 43]

const [primeroNumero, ...restoNumeros] = pointsList;
console.log(primeroNumero); // Output: 32
console.log(restoNumeros); // output: [54, 21, 64, 75, 43]

// Ejercicio 3.2

const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'}; 
const {name: toyName, ...restoPropiedades} = toy;
console.log(toyName); // Output: Bus laiyiar
console.log(restoPropiedades); // Output: {date: '20-30-1995', color: 'multicolor'}

// Ejercicio 3.3

const pointsList1 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const newlist = [...pointsList1, ...pointsLis2];
console.log(newlist); // Output: [32, 54, 21, 64, 75, 43, 54, 87, 99, 65, 32]

// Ejercicio 3.4

const toy2 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const newToy = {...toy2, ...toyUpdate};
console.log(newToy); // Output: {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor', lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}

// Ejercicio 3.5

const colorours = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const copia = [...colorours.slice(0,2), ...colorours.slice(3)];
console.log(copia); // Output: ['rojo', 'azul', 'verde', 'naranja']

// Ejercicio 4.1

const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const names = users.map(user=> user.name);
console.log(names); // Output: ['Abel', 'Julia', 'Pedro', 'Amanda']

// Ejercicio 4.2

const users2 = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const names2 = users2.map (users2 => users2.name.startsWith('A') ? 'Anacleto' : users2.name);
console.log(names2); // Output: ['Anacleto', 'Julia', 'Pedro', 'Anacleto']

// Ejercicio 4.3 

const cities = [
	{isVisited:true, name: 'Tokyo'}, 
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'}, 
	{isVisited:false, name: 'Seul'}
];
const citiesname = cities.map (cities=> cities.isVisited ? `${cities.name} (Visitado)` : cities.name);
console.log(citiesname); // Output: ['Tokyo (Visitado)', 'Madagascar', 'Amsterdam (Visitado)', 'Seul']

// Ejercicio 5.1

const ages3= [22, 14, 24, 55, 65, 21, 12, 13, 90];

const newnumbers2 = ages3.filter(age =>age >18);
console.log(newnumbers2); // Output: [22, 24, 55, 65, 21, 90]

// Ejercicio 5.2

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const evenages = ages.filter (ages => ages % 2 ===0);
console.log(evenages); // Output: [22, 14, 24, 12, 90]

// Ejercicio 5.3 

const streamers1 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, 
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const lolstreamers = streamers1.filter (streamer => streamer.gameMorePlayed === 'League of Legends');
console.log(lolstreamers); // Output: [{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'}]

// Ejercicio 5.4

const streamers2 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const streamersa = streamers2.filter (streamer => streamer.name.toLocaleLowerCase().includes('u'));
console.log(streamersa); // Output: [{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'}, {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}]

// Ejercicio 5.5 

const streamers3 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const streamerslegends = streamers3.filter (streamer => streamer.gameMorePlayed.includes("Legends") && streamer.age >35 && (streamer.gameMorePlayed = streamer.gameMorePlayed.toUpperCase()));
console.log(streamerslegends); // Output: [{name: 'Reven', age: 43, gameMorePlayed: 'LEAGUE OF LEGENDS'}]

// Ejercicio 6.1

const numbers = [32, 21, 63, 95, 100, 67, 43];

const findnumbers = numbers.find(number=> number === 100);
console.log(findnumbers); // Output: 100

// Ejercicio 6.2 

const movies = [
	{title: 'Madagascar', stars: 4.5, date: 2015},
	{title: 'Origen', stars: 5, date: 2010},
	{title: 'Your Name', stars: 5, date: 2016}
];

const agemovie = movies.find (movie => movie.date === 2010);
console.log(agemovie);

// Ejercicio 6.3 

const aliens = [
	{name: 'Zalamero', planet: 'Eden', age: 4029},
	{name: 'Paktu', planet: 'Andromeda', age: 32},
	{name: 'Cucushumushu', planet: 'Marte', age: 503021}
];



const mutations = [
	{name: 'Porompompero', description: 'Hace que el alien pueda adquirir la habilidad de tocar el tambor'},
	{name: 'Fly me to the moon', description: 'Permite volar, solo y exclusivamente a la luna'},
	{name: 'Andando que es gerundio', description: 'Invoca a un señor mayor como Personal Trainer'}
];


const alienAvatar = aliens.find (alien=> alien.name === 'Cucushumushu');
const mutatioavatar = mutations.find (mutation => mutation.name === 'Porompompero');
const newaliente = {...alienAvatar, mutation: mutatioavatar};
console.log(newaliente);

// Ejercicio 7.1 

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5}, 
    {name: 'Maria Aranda Jimenez', score: 1}, 
    {name: 'Cristóbal Martínez Lorenzo', score: 6}, 
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const notexams = exams.reduce((accumulator, currentValue) => accumulator + currentValue.score,0);

console.log(notexams);


// Ejercicio 7.2 

const exams2 = [
    {name: 'Yuyu Cabeza Crack', score: 5}, 
    {name: 'Maria Aranda Jimenez', score: 1}, 
    {name: 'Cristóbal Martínez Lorenzo', score: 6}, 
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const passexams = exams2.reduce((accumulator, currentValue) => accumulator + ((currentValue.score >=5) ? currentValue.score : 0),0);
console.log(passexams);

// Ejercicio 7.3 

const exams3 = [
    {name: 'Yuyu Cabeza Crack', score: 5}, 
    {name: 'Maria Aranda Jimenez', score: 1}, 
    {name: 'Cristóbal Martínez Lorenzo', score: 6}, 
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const averagexams = exams3.reduce((accumulator, currentValue) => accumulator + ((currentValue.score) / exams3.length),0);
console.log(averagexams);

// Ejercicio 8.1 BONUS

const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
]

const rpggames = videogames.filter (videogames =>videogames.genders.includes('RPG'));
const averagerpggames = rpggames.reduce((accumulator, currentValue) => accumulator + ((currentValue.score) / rpggames.length),0);
console.log(rpggames);
console.log(averagerpggames);


// Ejercicio 9 

const film = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

const uniqueCategories = [];

for (const movie of movies) {
  // Recorremos cada categoría de la película
  for (const category of movie.categories) {
    // Si aún no está en el array, la agregamos
    if (!uniqueCategories.includes(category)) {
      uniqueCategories.push(category);
    }
  }
}
console.log(categories[category]);  // ["comedia", "aventura", "acción", "thriller", "animación"]


// Ejercicio 10 
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

let totalvolume = 0;
let count = 0;

for (const user of users) {
    for (const sound in user.favoritesSounds) { 
         totalvolume += user.favoritesSounds[sound].volume;
         count++;
} 
}
const averagevolume = totalvolume / count;
console.log(averagevolume); // Output: 57.5


// Ejercicio 11

const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

for (const user of users) { 
    for (const sound in user.favoritesSounds) {
        counts[sound] = (counts[sound] || 0) + 1;
}
}
const counts = {};
console.log(counts); // Output: {waves: 3, rain: 1, firecamp: 3, shower: 2, train: 2, wind: 1}

// Ejercicio 12 

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(mainCharacters, characterName) {
  return mainCharacters.indexOf(characterName);
}
console.log(findArrayIndex(mainCharacters, "Luke")); // Output: 0
console.log(findArrayIndex(mainCharacters, "Han Solo")); // Output: 2
console.log(findArrayIndex(mainCharacters, "Anakin")); // Output: 5

// Ejercico 13

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function removeArrayIndex(mainCharacters, index) {
  mainCharacters.splice(index, 1);
  return mainCharacters;
}
console.log(removeArrayIndex(mainCharacters, 1)); // Output: ["Luke", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]
console.log(removeArrayIndex(mainCharacters, 4)); // Output: ["Luke", "Leia", "Han Solo", "Chewbacca", "Anakin", "Obi-Wan"]
console.log(removeArrayIndex(mainCharacters, 0)); // Output: ["Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]

// Ejercicio 14

const dice = [1, 2, 3, 4, 5, 6];
function rollDice(dice) {
  const randomIndex = Math.floor(Math.random() * dice.length);
  return dice[randomIndex];
}

console.log(rollDice(dice)); // Output: Random number between 1 and 6

// Ejercicio 15 

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swapFantascticFour(fantasticFour, index1, index2) {
  const temp = fantasticFour[index1];
  fantasticFour[index1] = fantasticFour[index2];
  fantasticFour[index2] = temp;
  return fantasticFour;
}
console.log(swapFantascticFour(fantasticFour, 0, 1)); // Output: ["Mr. Fantástico", "La antorcha humana", "La mujer invisible", "La cosa"]
console.log(swapFantascticFour(fantasticFour, 3, 2)); // Output: ["La antorcha humana", "Mr. Fantástico", "La cosa", "La mujer invisible"]