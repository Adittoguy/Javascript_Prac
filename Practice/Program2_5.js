function CheckEven(iNo)
{
    if((iNo % 2)== 0)
    {
        return true;
    }
    else
    {
        return false;
    }
}

function main()
{
    let iValue = 52;
    let bRet = false;

    bRet = CheckEven(iValue);

    if(bRet == true)
    {
        console.log(`${iValue} is Even`);
    }
    else
    {
        console.log(`${iValue} is Odd`);
    }
}

main();