function Percentage(iNo1, iNo2)
{
    let fResult = 0;

    if(iNo1 == 0)
        return 0;

    fResult = (iNo2 / iNo1) * 100;

    return fResult;
}

function main()
{
    let iValue1 = 40;
    let iValue2 = 50;
    let fRet = 0;

    fRet = Percentage(iValue1, iValue2);

    console.log(`Percentage obtained ${fRet}`)
}

main();