function CheckLeapYear(iNo)
{
    if((iNo % 4 ==0) && (iNo % 100 ==0) || (iNo % 400 == 0))
    {
        console.log(`${iNo} is leap year`);
    }
    else
    {
        console.log(`${iNo} is not a leap year`);
    }
}

function main()
{
    let iYear = 2000;

    CheckLeapYear(iYear);
}

main();