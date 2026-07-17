function reverseString (str) {
    return str.split('').map(letter =>  
        letter === letter.toUpperCase()?
        letter.toLowerCase():
        letter.toUpperCase()
    ).join('');
}

export {reverseString};