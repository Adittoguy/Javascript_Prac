function RectangleArea(Width, Height)
{
    let Area = 0;
    Area = Width * Height;
    return Area;
}

function main()
{
    let fValue1 = 5;
    let fValue2 = 8;
    let dRet = 0;

    dRet = RectangleArea(fValue1, fValue2);

    console.log(`Area of Rectangle is ${dRet}`);
}

main();