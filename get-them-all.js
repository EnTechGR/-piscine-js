// get-them-all.js
export const getArchitects = () => {
    // Select all <a> tags, as per the problem description "the first array contains the architects, all corresponding to a <a> tag"
    const architects = Array.from(document.getElementsByTagName('a'));

    // Select all direct children of the <div> inside the <body>, which represent all people.
    // Then filter out the architects (<a> tags) to get the non-architects (<span> tags based on get-them-all.data.js).
    const allPeople = Array.from(document.querySelectorAll('body > div > *'));
    const nonArchitects = allPeople.filter(element => element.tagName !== 'A');

    return [architects, nonArchitects];
};

export const getClassical = () => {
    // Get all elements with the class 'classical'. These are the classical architects.
    const classicalArchitects = Array.from(document.getElementsByClassName('classical'));

    // Get all architects (<a> tags) and then filter out the classical ones to get non-classical architects.
    const allArchitects = Array.from(document.getElementsByTagName('a'));
    const nonClassicalArchitects = allArchitects.filter(arch => !arch.classList.contains('classical'));

    return [classicalArchitects, nonClassicalArchitects];
};

export const getActive = () => {
    // Get all elements that have both 'classical' and 'active' classes. These are the active classical architects.
    const activeClassicalArchitects = Array.from(document.querySelectorAll('.classical.active'));

    // Get all classical architects and then filter out the active ones to get non-active classical architects.
    const classicalArchitects = Array.from(document.getElementsByClassName('classical'));
    const nonActiveClassicalArchitects = classicalArchitects.filter(arch => !arch.classList.contains('active'));

    return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

export const getBonannoPisano = () => {
    // Get the HTML element of the architect with the ID 'BonannoPisano'.
    const bonannoPisano = document.getElementById('BonannoPisano');

    // Get all active classical architects (elements with both 'classical' and 'active' classes).
    // Then filter out BonannoPisano to get the remaining HTML elements of active classical architects.
    const allActiveClassicalArchitects = Array.from(document.querySelectorAll('.classical.active'));
    const remainingActiveClassicalArchitects = allActiveClassicalArchitects.filter(arch => arch.id !== 'BonannoPisano');

    return [bonannoPisano, remainingActiveClassicalArchitects];
};