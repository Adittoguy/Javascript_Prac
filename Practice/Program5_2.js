function FindMaxNumber(iNo1, iNo2)
{
    if(iNo1 > iNo2)
    {
        return iNo1;
    }
    else
    {
        return iNo2;
    }
}

function main()
{
    let iValue1 = 4;
    let iValue2 = 5;
    let iRet = 0;

    iRet = FindMaxNumber(iValue1, iValue2);

    console.log(`${iRet} is Greater number`)
}

main();