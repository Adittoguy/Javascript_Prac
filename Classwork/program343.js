
function Factorial(no)
{
    let iCnt = 0;
    let iFact = 1;

    // for(iCnt = 1; iCnt <= no; iCnt++)
    // {
    //     iFact *= iCnt;
    // }

    while(no != 0)
    {
        iFact *= no;
        no--;
    }

    return iFact;
}

function main()
{
    let iValue = 20;
    let iRet = 0;

    iRet = Factorial(iValue);

    console.log("Factorial of ${iValue} is $(iRet)");       // Change
}

main();

