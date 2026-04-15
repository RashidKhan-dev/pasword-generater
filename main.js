alert("Password generator me welcome");
var name = prompt("write your name");
var small = "abcdefghijklmnopqrstuvwxyz";
var capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number = "0123456789";
var symbol = "!@#$";
var length = prompt("write the password length (5 to 12)");
if (length < 5 || length > 12) {
    alert("The wrong length was set to the default of 8")
    length = 8;
}
var all = small + capital + number + symbol;
var password = "";
for (var i = 0; i <length; i++) {
    var random = Math.floor(Math.random() * all.length);
    var ch = all.charAt(random);
    password = password + ch;
}
alert("Hello" + name + "\n it's your password: \n" + password);