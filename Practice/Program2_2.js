function Display(iNo)
{
    let Patt = '';

    while(iNo > 0)
    {   
        Patt = Patt + '*\t';
        iNo--;
    }
    console.log(Patt);
}

function main()
{
    let iValue = 5;

    Display(iValue);
}

main();