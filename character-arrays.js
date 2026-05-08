// Task 1: Decode the Reversed Messages

let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = message1.split("").reverse().join("");
console.log(decoded1);

let message2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = message2.split("").reverse().join("");
console.log(decoded2);

let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = message3.split("").reverse().join("");
console.log(decoded3);

let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = message4.split("").reverse().join("");
console.log(decoded4);

// Task 2: Write and reverse my own messages

let myMessage1 = "Keep pushing forward every day";
let reversed1 = myMessage1.split("").reverse().join("");
console.log(reversed1);

let myMessage2 = "You are doing better than you think";
let reversed2 = myMessage2.split("").reverse().join("");
console.log(reversed2);