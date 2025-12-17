function EvenFactorial(iNo)
{
    let iCnt = 0;
    let EvenFactMul = 1;

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        if((iCnt % 2) == 0)
        {
            EvenFactMul = EvenFactMul * iCnt;
        }
    }
    return EvenFactMul;
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = EvenFactorial(iValue);

    console.log(`${iRet}`);
}

main();