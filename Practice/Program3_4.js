function DisplayConvert(ch)
{
    if(ch >= 'A' && ch <= 'Z')
    {
        let lwrstr = ch.toLowerCase();
        console.log(lwrstr);
    }
    else if(ch >= 'a' && ch <= 'z')
    {
        let uprstr = ch.toUpperCase();
        console.log(uprstr);
    }
}

function main()
{
    let cValue = 'a';

    DisplayConvert(cValue);
}

main();