function CheckEvenOdd(iNo)
{
    if((iNo % 2) == 0)
    {
        console.log(`${iNo} is even`);
    }
    else
    {
        console.log(`${iNo} is odd`);
    }
}

function main()
{
    let iValue = 3;

    CheckEvenOdd(iValue);
}

main();