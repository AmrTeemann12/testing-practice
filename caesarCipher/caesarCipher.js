function isLowerCase(str) {
  return str === str.toLowerCase()
}

function isAlphabetic(char) {
  const code = char.charCodeAt(0);
  return (code >= 65 && code <= 90)
    || (code >= 97 && code <= 122);
}

export function caesarCipher(str, shift) {
  return str.split('')
    .map(letter => {
      if (!isAlphabetic(letter)) return letter;

      const code = letter.charCodeAt(0);
      const shifted = code + (shift % 26);//normalize shift

      if (isLowerCase(letter)) {
        return shifted > 122 ?
          String.fromCodePoint(shifted - 26):
          String.fromCodePoint(shifted);
      } else {
        return shifted > 90 ?
          String.fromCodePoint(shifted - 26):
          String.fromCodePoint(shifted);
      }
    })
    .join('');
}