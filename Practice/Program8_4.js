function Table(iNo)
{
    let iCnt = 0;
    let Patt = '';

    for(iCnt = 1; iCnt <= 10; iCnt++)
    {
        Patt = Patt + `${iCnt * iNo}\t`;
    }
    console.log(Patt);  
}

function main()
{
    let iValue = 10;

    Table(iValue);
}

main();