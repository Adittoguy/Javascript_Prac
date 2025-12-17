
function CheckNumberType(iNo)
{
    if(iNo > 0)
    {
        console.log(`${iNo} is Positive`);
    }
    else if(iNo < 0)
    {
        console.log(`${iNo} is Negative`)
    }
    else
    {
        console.log(`${iNo} is Zero`);
    }
}

function main()
{
    let iValue = 30;

    CheckNumberType(iValue);
}

main();