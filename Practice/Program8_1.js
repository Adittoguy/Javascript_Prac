function CheckNumber(iNo)
{
    if(iNo <= 50)
    {
        console.log(`Small`);
    }
    else if(iNo > 50 && iNo<= 100)
    {
        console.log(`Medium`);
    }
    else
    {
        console.log(`Large`);
    }
}

function main()
{
    let iValue = 101;

    CheckNumber(iValue);
}

main();