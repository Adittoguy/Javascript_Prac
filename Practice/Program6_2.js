function CheckGreater(iNo)
{
    if(iNo > 100)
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
    let iValue = 101;
    let bRet = false;

    bRet = CheckGreater(iValue);

    if(bRet == true)
    {
        console.log(`${iValue} is Greater`);
    }
    else
    {
        console.log(`${iValue} is Smaller`);
    }
}

main();