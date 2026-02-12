function Time() {
    let date = new Date;
    return(
        <h2>
            {date.toLocaleTimeString()}
        </h2>
    );
}

export default Time;