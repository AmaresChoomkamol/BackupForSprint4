let mockedTime = null;

const setTime = (req, res) => {
    const { currentDateTime } = req.body;
    if (currentDateTime) {
        mockedTime = new Date(currentDateTime);
        console.log(`[TEST MODE] Time set to: ${mockedTime.toISOString()}`);
    }
    res.status(200).json({ message: "Time updated", currentDateTime: mockedTime });
};

const resetTime = (req, res) => {
    mockedTime = null;
    console.log(`[TEST MODE] Time reset to real time`);
    res.status(200).json({ message: "Time reset to real server time" });
};

const getMockedTime = () => mockedTime;

module.exports = {
    setTime,
    resetTime,
    getMockedTime
};
