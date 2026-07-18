const latinInput = document.querySelector("#latinInput");
const morseInput = document.querySelector("#morseInput");
const encodeButton = document.querySelector("#encodeButton");
const decodeButton = document.querySelector("#decodeButton");
const morseResult = document.querySelector("#morseResult");
const latinResult = document.querySelector("#latinResult");

const getLatinCharacterList = (text) => {
    return text.split("");
};

const latinToMorse = {
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    V: "...-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--.."
};

const translateLatinCharacter = (character) => {
    return latinToMorse[character];
};

console.log(getLatinCharacterList("Hello, world"));
console.log(translateLatinCharacter("A"));

const encode = (text) => {
    const characters = getLatinCharacterList(text);

    return characters
        .map((character) => {
            if (character === " ") {
                return "/";
            }

            return translateLatinCharacter(character.toUpperCase());
        })
        .join(" ");
};

const morseToLatin = {
    "-": "T",
    "--": "M",
    "---": "O",
    "--.": "G",
    "--.-": "Q",
    "--..": "Z",
    "-.": "N",
    "-.-": "K",
    "-.--": "Y",
    "-.-.": "C",
    "-..": "D",
    "-..-": "X",
    "-...": "B",
    ".": "E",
    ".-": "A",
    ".--": "W",
    ".---": "J",
    ".--.": "P",
    ".-.": "R",
    ".-..": "L",
    "..": "I",
    "..-": "U",
    "..-.": "F",
    "...": "S",
    "...-": "V",
    "....": "H"
};

const getMorseCharacterList = (morse) => {
    return morse.split(" ");
};

const translateMorseCharacter = (character) => {
    return morseToLatin[character];
};

const decode = (morse) => {
    const characters = getMorseCharacterList(morse);

    return characters
        .map((character) => {
            if (character === "/") {
                return " ";
            }

            return translateMorseCharacter(character);
        })
        .join("");
};

console.log(encode("Hello"));
console.log(encode("Hello world"));

console.log(decode(".... . .-.. .-.. ---"));
console.log(decode(".... . .-.. .-.. --- / .-- --- .-. .-.. -.."));

encodeButton.addEventListener("click", () => {
    morseResult.textContent = encode(latinInput.value);
});

decodeButton.addEventListener("click", () => {
    latinResult.textContent = decode(morseInput.value);
});