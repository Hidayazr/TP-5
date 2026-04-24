let D =Math.floor(Math.random()*10)+1;
let score =0;
let B =false;
while(!B) {
    let C=parseInt(prompt("entrer un nombre entre 1 et 10 :"));
    score++;
    if (C<D) {
        window.alert("C'est plus grand !");
    }else if (C>D) {
        window.alert("C'est plus petit !");
    }else {
        window.alert("Exact");
        B=true
    }
}
window.alert("le nombre de tentatives est:" +score)
