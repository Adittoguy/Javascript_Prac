function Pattern(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {
        Patt = Patt +`$\t*\t`;
    }
    console.log(Patt)
}

function main()
{
    let iValue = 5;

    Pattern(iValue);
}

main();