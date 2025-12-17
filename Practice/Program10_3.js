function KMToMeter(iNo)
{
    let Meter = 0;
    Meter = iNo * 1000;
    return Meter;
}

function main()
{
    let fValue = 5;
    let dRet = 0;

    dRet = KMToMeter(fValue);

    console.log(`Distance in Meter is ${dRet}`);
}

main();