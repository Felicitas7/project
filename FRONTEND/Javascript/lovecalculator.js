let firstName=prompt("Enter the first person's name:");
let secondName=prompt("Enter the second person's name:");
let loveScore=Math.floor(Math.random()*100)+1;
if (loveScore >100) {
    alert(firstName + secondName + "have a love score of" +loveScore+ "%" + "You love yourselves like Romeo love Juliet.");

} else {
    alert(firstName + secondName + "have a love score of" +loveScore+ "%");
};



