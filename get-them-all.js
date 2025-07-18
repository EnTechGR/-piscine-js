export const getArchitects = () => {
    const architects = Array.from(document.getElementsByTagName('a'));
    const allPeople = Array.from(document.querySelectorAll('body > div > *'));
    const nonArchitects = allPeople.filter(element => element.tagName !== 'A');
    return [architects, nonArchitects];
};

export const getClassical = () => {
    const architects = Array.from(document.getElementsByTagName('a'));
    const classicalArchitects = architects.filter(arch => arch.classList.contains('classical'));
    const nonClassicalArchitects = architects.filter(arch => !arch.classList.contains('classical'));
    return [classicalArchitects, nonClassicalArchitects];
};

export const getActive = () => {
    const classicalArchitects = Array.from(document.getElementsByClassName('classical'));
    const activeClassicalArchitects = classicalArchitects.filter(arch => arch.classList.contains('active'));
    const nonActiveClassicalArchitects = classicalArchitects.filter(arch => !arch.classList.contains('active'));
    return [activeClassicalArchitects, nonActiveClassicalArchitects];
};

export const getBonannoPisano = () => {
    const bonannoPisano = document.getElementById('BonannoPisano');
    const activeClassicalArchitects = Array.from(document.getElementsByClassName('classical active'));
    const remainingActiveClassicalArchitects = activeClassicalArchitects.filter(arch => arch.id !== 'BonannoPisano');
    return [bonannoPisano, remainingActiveClassicalArchitects];
};