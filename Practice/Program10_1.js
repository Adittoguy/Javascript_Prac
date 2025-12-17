function CircleArea(Radius)
{
    let PI = 3.14;

    let Area = 0;
    Area = PI * Radius * Radius;
    return Area;
}

function main()
{
    let fValue = 5;
    let dRet = 0;

    dRet = CircleArea(fValue);

    console.log(`Area of Circle is ${dRet}`);
}

main();