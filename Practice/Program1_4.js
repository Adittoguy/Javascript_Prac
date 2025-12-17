function Check(iNo)
{
    if((iNo % 5)== 0)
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
    let iValue = 521;
    let bRet = false;

    bRet = Check(iValue);

    if(bRet == true)
    {
        console.log(`${iValue} is divisible by 5`);
    }
    else
    {
        console.log(`${iValue} is not Divisible by 5`);
    }
}

main();