function CheckEqual(iNo1, iNo2)
{
    if(iNo1 == iNo2)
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
    let iValue1 = 3;
    let iValue2 = 4;
    let bRet = false;

    bRet = CheckEqual(iValue1, iValue2);

    if(bRet == true)
    {
        console.log(`${iValue1} and ${iValue2} are Equal`);
    }
    else
    {
        console.log(`${iValue1} and ${iValue2} are not Equal`);
    }
}

main();