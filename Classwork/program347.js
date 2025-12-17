
function PerfectNumber(no)
{
    let iCnt = 0;
    let iSum = 0;

    for(iCnt = 1; iCnt <= no/2; iCnt++)
    {
        if((no % iCnt) == 0)
        {
            iSum += iCnt;
        }
    }

    if(iSum == no)
    {
        return true;
    }
    else
    {
        return false;
    }
}

function main()
{
    let iValue = 6;
    let bRet = false;

    bRet = PerfectNumber(iValue);

    if(bRet == true)
    {
        console.log(`${iValue} is Perfect number`);
    }
    else
    {
        console.log(`${iValue} is Not Perfect number`);    
    }
}

main();

