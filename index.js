const jokec = document.getElementById('joke');
const button = document.getElementById('btn');

const url =
  "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political";

const getjoke = () => {
  fetch(url)
    .then(response => response.json())
    .then(item => {
      if (item.type === "single") {
        jokec.textContent = item.joke;
      } else {
        jokec.textContent = `${item.setup} - ${item.delivery}`;
      }
    })
    .catch(error => {
      jokec.textContent = "Failed to load joke.";
      console.error(error);
    });
};

button.addEventListener('click', getjoke);

getjoke();