function DisplayOdd(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= iNo; iCnt+= 2)
    {
        Patt = Patt + `${iCnt}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    DisplayOdd(iValue);
}

main();