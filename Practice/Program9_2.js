function DollarToInr(iNo)
{
    let iDol = 0;
    iDol = iNo * 70;
    return iDol;
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = DollarToInr(iValue);

    console.log(`${iValue} Dollar is ${iRet} Rupees`);
}

main();