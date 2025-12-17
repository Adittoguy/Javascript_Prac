function DisplayEvenFactor(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= (iNo / 2); iCnt++)
    {
        if(iNo % iCnt == 0 && iCnt % 2 == 0)
        {
            Patt = Patt + `${iCnt}\t`;
        }
    }
    console.log(Patt);
}

function main()
{
    let iValue = 20;

    DisplayEvenFactor(iValue);
}

main();