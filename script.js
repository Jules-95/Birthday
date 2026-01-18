function celebrate() {
    // Lancer le son
    const audio = new Audio('asset/gloire.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {});

    // Cacher le bouton
    const button = document.querySelector('.birthday-btn');
    button.style.display = 'none';

    const lyricsContainer = document.getElementById('lyrics');
    lyricsContainer.innerHTML = '';

    let index = 0;
    const activeLines = [];
    const LINE_HEIGHT = 40; // doit matcher ton CSS
    const MAX_LINES = 6;

    // Afficher la première ligne immédiatement
    if (index < lyrics.length) {
        const line = document.createElement('div');
        line.className = 'lyrics-line';
        line.textContent = lyrics[index];
        lyricsContainer.appendChild(line);
        activeLines.push(line);
        index++;
    }

    const interval = setInterval(() => {
        if (index >= lyrics.length) {
            clearInterval(interval);
            
            // Attendre la fin de la musique pour afficher le bouton
            setTimeout(() => {
                showReplayButton();
            }, 3000); // 3 secondes après la dernière paroles
            return;
        }

        // Créer la nouvelle ligne (au centre)
        const line = document.createElement('div');
        line.className = 'lyrics-line';
        line.textContent = lyrics[index];
        lyricsContainer.appendChild(line);

        activeLines.push(line);

        // Décaler toutes les lignes vers le haut
        activeLines.forEach((el, i) => {
            el.style.transform = `translateY(-${i * LINE_HEIGHT}px)`;
        });

        // Supprimer la ligne qui sort par le haut
        if (activeLines.length > MAX_LINES) {
            const oldLine = activeLines.shift();
            oldLine.remove();
        }

        index++;
    }, 2700);
}

// ==================
// PAROLES
// ==================

const lyrics = [
    "Gloire à lui",    
    "Gloire à lui (hey!)",
    "Joris dans la vie",
    "Maître Pichot dans la nuit",
    "Il se connecte, ça frémit dans le salon",
    "On sait déjà qu'on va jouer pour son blason",
    "Sur le terrain volant, il pilote comme un chef",
    "Le ballon tremble, le but adverse fait ses aveux de faiblesse",
    "Dans l'enfer galactique, il débarque en douceur",
    "Il rit, mais pour l'ennemi c'est la stupeur",
    "Les aliens prient pour un miracle en retard",
    "Quand Joris vise, c'est écrit dans le brouillard",
    "Gloire à lui, à Joris, à Maître Pichot",
    "On suit son flare, on copie tous ses combos",
    "Sur chaque jeu, il nous met au cachot",
    "Sans lui on est rien, on le crie bien haut",
    "Gloire à lui, à Joris, à Maître Pichot (hey!)",
    "On veut sa place, mais on finit en déco",
    "C'est son anniversaire, le trône est à son dos",
    "Sans lui on est rien, qu'on le grave dans la peau",
    "Sur Sea of Thieves il trace une ligne dans l'écume",
    "On rame derrière, on s'étouffe dans la brume",
    "Son pavillon flotte, nos coffres prennent peur",
    "Même les requins s'écartent de son moteur",
    "Sur le champ de bataille, il marche détendu",
    "Les balles se perdent, lui sort toujours du champ de vue",
    "Quand il prend les fléchettes, c'est soudain très brutal",
    "Une cible, un tir, on l'appelle The Bullet dans le local",
    "Gloire à lui, à Joris, à Maître Pichot",
    "On suit son flare, on copie tous ses combos",
    "Sur chaque jeu, il nous met au cachot",
    "Sans lui on est rien, on le crie bien haut",
    "Gloire à lui, à Joris, à Maître Pichot (oh ouais)",
    "On veut sa place, mais on finit en déco",
    "C'est son anniversaire, le trône est à son dos",
    "Sans lui on est rien, qu'on le grave dans la peau",
    "Sous l'océan profond, il a bâti son empire",
    "Ma base à côté, c'est juste un vieux souvenir",
    "Des vitres partout, des couloirs infinis",
    "Sa station brille, la mienne rouille dans l'oubli",
    "Gloire à lui, que la soirée l'applaudisse",
    "Qu'on remplisse son verre comme on remplit ses succès sur la liste",
    "À notre ami, notre boss, notre guide, notre mec chaud",
    "Joyeux level up, Maître Joris Pichot"

];

function showReplayButton() {
    // Effacer toutes les paroles affichées
    const lyricsContainer = document.getElementById('lyrics');
    lyricsContainer.innerHTML = '';
    
    // Afficher le nouveau bouton
    const button = document.querySelector('.birthday-btn');
    button.style.display = 'block';
    button.textContent = 'Belle Beuteu Cake';
    button.setAttribute('onclick', 'showBirthdayCake()');
}

function showBirthdayCake() {
    // Cacher le bouton
    const button = document.querySelector('.birthday-btn');
    button.style.display = 'none';
    
    // Afficher le gros emoji gateau au centre
    document.body.innerHTML = '<div class="cake-emoji">🎂</div>';
}
