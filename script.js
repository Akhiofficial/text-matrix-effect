const para = document.querySelector("p");
const character = "ABCDEFGHIJKLMNOPabcdefghijklmnopqrstuvwxyz0123456789";
const text = para.innerText;

let itr = 0;

para.addEventListener("mouseenter", () => {
  function randomizeText() {
    setInterval(() => {
      let str = text
        .split("")
        .map((char, index) => {
          if (index < itr) {
            return char;
          }

          return character.split("")[
            Math.floor(Math.random() * character.length)
          ];
        })
        .join("");

      para.innerText = str;

      itr += 0.3;
    }, 60);
  }

  randomizeText();
});
