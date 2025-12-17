function Display(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = -iNo; iCnt <= iNo; iCnt++)
    {
        Patt = Patt + `${iCnt}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    Display(iValue);
}

main();
