function FactorialDifference(iNo)
{
    let iCnt = 0;
    let EvenFactMul = 1;
    let OddFactMul = 1;

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        if((iCnt % 2) == 0)
        {
            EvenFactMul = EvenFactMul * iCnt;
        }
        else
        {
            OddFactMul= OddFactMul * iCnt;
        }
    }
    return EvenFactMul - OddFactMul;
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = FactorialDifference(iValue);

    console.log(`${iRet}`);
}

main();