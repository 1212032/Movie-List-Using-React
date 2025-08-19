const API_KEY = "b3463b52eb8453786e6bed67c44218f9"
const BASE_URL = "https://api.themoviedb.org/3"
const READ_API_KEY ="eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMzQ2M2I1MmViODQ1Mzc4NmU2YmVkNjdjNDQyMThmOSIsIm5iZiI6MTc1NTY0MjQ5OS4zNzksInN1YiI6IjY4YTRmYTgzMTM0NjYzZjI4ODNlODM1MCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.jqM7T5jAUYrzfemwwZgnpfj7wYZMnShiEjb3IJJxxYM"


export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json()

    return data.results

}

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    const data = await response.json()

    return data.results
}