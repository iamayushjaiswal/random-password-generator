const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
function passwordGenerator(){
var firstPassword="";
var secondPassword="";
var length=document.getElementById("password-length").value;
for(var i=0; i<length; i++)
{
        var index1=Math.floor(Math.random()*characters.length);
        var index2=Math.floor(Math.random()*characters.length);
        firstPassword+=characters[index1];
        secondPassword+=characters[index2];
console.log(firstPassword);
}
document.getElementById("password1").value=firstPassword;
document.getElementById("password2").value=secondPassword;

}


function copier1(){
const text1=document.getElementById("password1");
text1.select();
document.execCommand("copy");
alert("Copied password 1");
}


function copier2(){
const text1=document.getElementById("password2");
text1.select();
document.execCommand("copy");
alert("Copied password 2");
}