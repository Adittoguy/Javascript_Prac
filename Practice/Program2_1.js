function Display(iNo)
{
    let iCnt = 0;
    let Patt = '';

    while(iCnt < iNo)
    {   
        Patt = Patt + '*\t';
        iCnt++;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    Display(iValue);
}

main();