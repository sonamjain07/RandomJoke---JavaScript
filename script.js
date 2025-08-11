let Joke = document.getElementById("joke");
let btn = document.getElementById("btn");
let url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single";

let getJoke = async () => {
    Joke.classList.remove("fade");
    let response = await fetch(url);   
        let data = await response.json();  

        Joke.textContent = `${data.joke}`; // update the joke text
        Joke.classList.add("fade");       
}
btn.addEventListener("click",getJoke);
getJoke();