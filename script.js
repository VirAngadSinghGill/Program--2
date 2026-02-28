document.write("Time to look at methods"+"<hr>")

var a="Hello World"
document.write(a.toUpperCase()+"<br>")
document.write(a.toLowerCase()+"<br>")
document.write(a.startsWith("H")+"<br>")

for (i=0;i<10;i++)
{
    document.write(i+"Vir"+"<br>")
}
var day;
switch(new Date().getDay())
{
    case 0:
    day="Sunday";break;
     case 1:
    day="Monday";break;
     case 2:
    day="Tuesday";break;
     case 3:
    day="Wednesday";break;
     case 4:
    day="Thursday";break;
     case 5:
    day="Friday";break;
     case 6:
    day="Saturday";break;
}
document.write("Today is " + day);