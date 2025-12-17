function NonFactor(iNo)
{
    let iCnt = 0;
    let Patt = ''

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        if(iNo % iCnt != 0)
        {
            Patt = Patt + `${iCnt}\t`;
        }
    }
    console.log(Patt);
}

function main()
{
    let iValue = 20;

    NonFactor(iValue);
}

main();