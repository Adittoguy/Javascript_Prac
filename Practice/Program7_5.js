function MultiplyDisplay(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        Patt = Patt + `${iNo * iCnt}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    MultiplyDisplay(iValue);
}

main();