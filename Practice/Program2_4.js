function Display(iNo, iFreq)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= iFreq; iCnt++)
    {
        Patt = Patt + `${iNo}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 4;
    let iCount = 5;

    Display(iValue, iCount);
}

main();