let arr=new Array(3);
for (let i=0; i<3;i++)
    {
        arr[i]=prompt("Enter number "+(i+1))
    }

let max=0;
for (let i=0; i<3;i++)
{
    max=Math.max(arr[i],max);
}

document.writeln("Largest number is "+max);