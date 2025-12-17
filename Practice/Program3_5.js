function CheckVowel(cValue)
{
    if(cValue == 'a' || cValue == 'e' || cValue == 'i' || cValue == 'o' || cValue == 'u' || cValue == 'A' || cValue == 'E' || cValue == 'I' || cValue == 'U' || cValue == 'O')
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
    let cValue = 'f';
    let bRet = false;

    bRet = CheckVowel(cValue);

    if(bRet == true)
    {
        console.log(`${cValue} is vowel`);
    }
    else
    {
        console.log(`${cValue} is not vowel`);
    }
}

main();