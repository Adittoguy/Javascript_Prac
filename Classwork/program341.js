
function CheckEvenOdd(no)
{
    if((no % 2) == 0)
    {
        console.log(no ," is even");
    }
    else
    {
        console.log(no ," is odd");
    }
}

function main()
{
    let iValue = 10;

    CheckEvenOdd(iValue);
}

main();

