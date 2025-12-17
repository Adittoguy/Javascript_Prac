function FactorDifference(iNo)
{
    let iCnt = 0;
    let FacSum = 0;
    let NonFacSum = 0;

    for(iCnt = 1; iCnt < iNo; iCnt++)
    {
        if((iNo % iCnt) ==0)
        {
            FacSum = FacSum + iCnt;
        }
        else if((iNo % iCnt)!= 0)
        {
            NonFacSum = NonFacSum + iCnt;
        }
    }
    return NonFacSum - FacSum; 
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = FactorDifference(iValue);

    console.log(`Difference is ${iRet}`);
}

main();