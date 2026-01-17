//inverser Chaine
function inverserChaine(chaine) {
    return chaine.split('').reverse().join('');
}

//compter Caracteres
function compterCaracteres(chaine) {
    return chaine.length;
}

//majuscule Premiere Lettre
function majusculePremiereLettre(phrase) {
    return phrase
        .split(' ')
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(' ');
}

//trouver maximum et minimum
function trouverMax(tab) {
    return Math.max(...tab);
}

function trouverMin(tab) {
    return Math.min(...tab);
}

//somme des elements dans un tableau
function sommeTableau(tab) {
    return tab.reduce((acc, val) => acc + val, 0);
}

//fitrer tableau selon une condition
function filtrerTableau(tab, condition) {
    // condition est une fonction qui retourne true ou false
    return tab.filter(condition);
}

//Factorielle
function factorielle(n) {
    if (n < 0) return undefined;
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

// verification nombre premier 
function estPremier(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// fibonacci
function fibonacci(termes) {
    if (termes <= 0) return [];
    if (termes === 1) return [0];
    let suite = [0, 1];
    for (let i = 2; i < termes; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }
    return suite;
}