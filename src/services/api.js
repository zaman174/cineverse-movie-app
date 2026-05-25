const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3ZDI3YWFiYWUxZGYzOGFhOGZkOTcyOWJmZTcwZmU0ZiIsIm5iZiI6MTc3OTYwODY2OC4xNjYwMDAxLCJzdWIiOiI2YTEyYWM1YzUwMjU2OGMwMzJhOWM5MTciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.OQ1gzhXYXxfHr1-Ik6ghFdNnQpHnTwLDvVBnEKgQYGw";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_TOKEN}`,
  },
};

export const fetchPopularMovies = async () => {
  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      options
    );

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${query}&language=en-US&page=1`,
      options
    );

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
};
export const fetchMovieDetails = async (id) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
        options
      );
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  export const fetchMovieTrailer = async (id) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
        options
      );
  
      const data = await response.json();
  
      const trailer = data.results.find(
        (video) =>
          video.type === "Trailer" && video.site === "YouTube"
      );
  
      return trailer ? trailer.key : null;
    } catch (error) {
      console.error(error);
      return null;
    }
  };