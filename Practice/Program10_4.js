function FhtoCs(Temp)
{
    let Celsius = 0;
    Celsius = (Temp -32 ) * (5/9);
    return Celsius;
}

function main()
{
    let fValue = 100;
    let dRet = 0;

    dRet = FhtoCs(fValue);

    console.log(`Conversion is ${dRet}`);
}

main();