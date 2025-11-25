const Switch = () => {
    let day=Number(prompt("enter day number"))
    switch (day) {
        case 1: return <h1>Mon</h1>; break;
        case 2: return <h1>tue</h1>; break;
        case 3: return <h1>wed</h1>; break;
        case 4: return <h1>thu</h1>; break;
        case 5: return <h1>fri</h1>; break;
        case 6: return <h1>sat</h1>; break;
        case 7: return <h1>sun</h1>; break;
    }
}

export default Switch