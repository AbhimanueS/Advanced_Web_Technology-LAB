/*
    Create an array of objects to store information about movies. Each object should have properties for
    movie name, starring, language, and rating. Use a loop to input data for n movies from the user
    and then display the information for all movies.
*/

let n = Number(prompt("Enter the number of movies"));
let arr = [];

for (let i = 0; i < n; i++) {
    let movie = {
        mn: prompt("Enter the name of movie "+(i+1)),
        ms: prompt("Starring of movie "+(i+1)),
        ml: prompt("Language of movie "+(i+1)),
        mr: prompt("Rating of movie "+(i+1))
    };
    arr.push(movie);
}

for (let i = 0; i < n; i++) {
    document.write(
        "<b>Movie " + (i + 1) + ":</b><br>" +
        "Name: " + arr[i].mn + "<br>" +
        "Starring: " + arr[i].ms + "<br>" +
        "Language: " + arr[i].ml + "<br>" +
        "Rating: " + arr[i].mr + "<br><br>"
    );
}

