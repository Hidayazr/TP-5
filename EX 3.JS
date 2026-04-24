const QUESTIONS =[ 
["Quel est le continent le plus froid du monde ?","Antarctique"],
["Quelle est la planète la plus proche du Soleil ?","Mercure"],
["Quel gaz indispensable à notre respiration est produit par les plantes ?","Oxygène"],
["Quel est le plus grand océan de la planète ?","Pacifique"],
["Quel est le métal dont le symbole chimique est Au ?","Or"],
["Quelle est la capitale du Japon ?","Tokyo"]
];
function lancerQuiz() {
    let score = 0;
    for (let i = 0; i < QUESTIONS.length; i++) {
    let question = QUESTIONS[i][0];
    let Reponse = QUESTIONS[i][1];
    let rep=prompt(question);
    if (rep == Reponse) {
        window.alert("Reponse juste");
        score++;
    }else {
        window.alert("Reponse fausse");
    }
}
window.alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}
lancerQuiz();
