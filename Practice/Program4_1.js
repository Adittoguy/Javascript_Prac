function Multiplyfactor(iNo)
{
    let iCnt = 0;
    let Multi = 1;

    for(iCnt = 1; iCnt <= (iNo / 2); iCnt++)
    {
        if(iNo % iCnt == 0)
        {
            Multi = Multi * iCnt;
        }
    }
    return Multi;
}

function main()
{
    let iValue = 10;
    let iRet = 0;

    iRet = Multiplyfactor(iValue)
    
    console.log(`${iRet} is product of all factors`);
}

main();