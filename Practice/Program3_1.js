function PirntEven(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= iNo; iCnt++)
    {   
        Patt = Patt + `${iCnt * 2}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    PirntEven(iValue);
}

main();