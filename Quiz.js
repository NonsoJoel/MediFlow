function getMonthName(month_number) {
    const months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
    if (month_number >= 1 && month_number <= 12) {
        return months[month_number - 1];
    } 
    else
    {
        return "Invalid Month";
    }

}

module.exports = getMonthName;