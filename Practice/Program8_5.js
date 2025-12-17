function ReverseTable(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 10; iCnt >= 1; iCnt--)
    {
        Patt = Patt + `${iCnt * iNo}\t`;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 10;

    ReverseTable(iValue);
}

main();
