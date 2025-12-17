function Multiply(iNo1, iNo2, iNo3)
{
    let iResult = 1;
    let iCount = 0;

    if(iNo1 != 0)
    {
        iResult = iResult * iNo1;
        iCount++;
    }

    if(iNo2 != 0)
    {
        iResult = iResult * iNo2;
        iCount++;
    }
    
    if(iNo3 != 0)
    {
        iResult = iResult *iNo3;
        iCount++;
    }

    if(iCount == 0)
    {
        return 0;
    }

    return iResult;
}

function main()
{
    let iValue1 = 2;
    let iValue2 = 4;
    let iValue3 = 5;
    let iRet = 0;

    iRet = Multiply(iValue1, iValue2, iValue3);

    console.log(`Product is ${iRet}`);
}

main();