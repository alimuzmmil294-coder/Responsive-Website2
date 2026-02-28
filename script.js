const jokes = [
  "Why did the web developer walk out of a restaurant? Because of the table layout.",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "Why do programmers always mix up Christmas and Halloween? Because Oct 31 == Dec 25.",
  "What’s the best thing about Switzerland? I don’t know, but the flag is a big plus.",
  "Why did the scarecrow win an award? Because he was outstanding in his field!",
  "My wife told me to stop impersonating a flamingo. I had to put my foot down.",
  "Why don't scientists trust atoms? Because they make up everything.",
  "What do you call a fake noodle? An impasta.",
  "How does a penguin build its house? Igloos it together.",
  "Why was the computer cold? It left its Windows open.",
];

let Paragraph = document.getElementById("para");
let Btn = document.getElementById("Btn");

let Interval = setInterval(() => {
  let rand = Math.floor(Math.random() * jokes.length);
  Paragraph.innerHTML = jokes[rand];
  console.log(rand);
}, 3000);

Btn.addEventListener("click", () => {
  let rand = Math.floor(Math.random() * jokes.length);
  Paragraph.innerHTML = jokes[rand];
});

let stop = document.getElementById("stop");
stop.addEventListener("click", () => {
  clearInterval(Interval);
});
