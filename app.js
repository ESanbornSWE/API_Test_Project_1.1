import mongoose from 'mongoose';
import Movie from './Models/Movie.js';
import Review from './Models/Review.js';
import User from './Models/User.js';
import express from 'express';
import movies from './routes/movies.js';
import users from './routes/users.js';
import reviews from './routes/reviews.js'

app.use("/movies", movies);
app.use("/users", users);
app.use("/reviews", reviews);

const app = express();

const port = 3000;

mongoose.connect('mongodb://localhost:27017/apiPracticeDb')

const db = mongoose.connection

db.on('error', (error) => console.error(error))
db.once('open', () => console.log('connected to db'))

app.use(express.json());

app.get('/', (req, res) => {
  res.send('The server is up');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// const newMovie = await Movie.create({
//     title : 'no director',
//     releaseDate : 5
// });

// console.log(newMovie);

// We want to get: the reviews for a movie, the reviews by a user, and a user's info

//let output = await Review.find({movieId: '6983947d5c0fd1f25c6a0a87'});

//get all reviewId's for a single movieId
//for each reviewId, check that the review is not already in the movieId's review array
//if not, add that reviewId to the movie's reviews array
//else skip
async function addReviews(inputMovieId){
  let reviewDocs = await Review.find({movieId: inputMovieId}).select('_id');
  let movieReviews = await Movie.findById(inputMovieId);
  let waiting = await reviewDocs.forEach(iterateReviews);
  return reviewDocs;
};

async function iterateReviews(reviewDocId, movieReviews) {
  if (typeof(movieReviews.reviews)){
    await movieReviews.updateOne({reviews: []});
  }//(movieReviews.reviews.includes(reviewDocId)){
   // return;
  //}
  else {
    movieReviews.reviews.push(reviewDocId);
    movieReviews.save();
  }
  await console.log(movieReviews.reviews);
};

//let output = await addReviews('6983947d5c0fd1f25c6a0a87');
//let movieReviews = await Movie.findById('6983947d5c0fd1f25c6a0a87');
//console.log(movieReviews);

//Get function DB
async function getData(inputId, inputSchema){
  let output = await inputSchema.findById(inputId);
  await console.log(output);
}

getData('6983947d5c0fd1f25c6a0a87', Movie);

