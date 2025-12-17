function SquareMeter(iNo)
{
    let SqM = 0;
    SqM = iNo * 0.0929;
    return SqM;
}

function main()
{
    let fValue = 100;
    let dRet = 0;

    dRet = SquareMeter(fValue);

    console.log(`Conversion is ${dRet}`);
}

main();