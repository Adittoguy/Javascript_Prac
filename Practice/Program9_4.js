function OddFactorial(iNo)
{
    let iCnt = 0;
    let OddFactMul = 1;

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        if((iCnt % 2) != 0)
        {
            OddFactMul = OddFactMul * iCnt;
        }
    }
    return OddFactMul;
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = OddFactorial(iValue);

    console.log(`${iRet}`);
}

main();