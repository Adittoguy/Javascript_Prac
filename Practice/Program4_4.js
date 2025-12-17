function SumNonFactors(iNo)
{
    let iCnt = 0;
    let NonFacSum = 0;

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        if((iNo % iCnt) != 0)
        {
            NonFacSum = NonFacSum + iCnt;
        }
    }
    return NonFacSum;
}

function main()
{
    let iValue = 5;
    let iRet = 0;

    iRet = SumNonFactors(iValue);

    console.log(`Sum of non facotrs  is ${iRet}`);
}

main();