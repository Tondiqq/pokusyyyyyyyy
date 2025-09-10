/**
 * Vytvoř funkci isPalindrome(str), která zjistí, zda je zadaný řetězec palindromem (slovo, které se čte stejně pozpátku)
 * Vstupní parametr str je řetězec.
 * Výstupní hodnota je booleanovská hodnota, která označuje, zda je zadaný řetězec palindromem.
 */
function isPalindrome(str) {
    const normalizedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return normalizedStr === normalizedStr.split('').reverse().join('');
}

console.log(isPalindrome("racecar")); // output: true
console.log(isPalindrome("hello")); // output: false
