document.writeln("Number    Square     Cube</br>");
function table(x)
{
    document.writeln("<pre>"+x+"      "+(x*x)+"      "+(x*x*x)+"</br>");

}
for(let i=5;i<16;i++)
{
    table(i);
}