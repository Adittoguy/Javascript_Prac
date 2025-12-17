function FactorReverse(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = (iNo / 2); iCnt >= 1; iCnt--)
    {
        if(iNo % iCnt == 0)
        {
            Patt = Patt + `${iCnt}\t`;
        }
    }
    console.log(Patt);
}

function main()
{
    let iValue = 20;

    FactorReverse(iValue);
}

main();