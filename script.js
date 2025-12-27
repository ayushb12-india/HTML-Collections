function SimpleInterest(prin, rate, time) {
    if (isNaN(prin) || isNaN(rate) || isNaN(time)) {
        throw ReferenceError("Invalid input")
    }
    if (prin < 0 || rate < 0 || time < 0) {
        throw RangeError("Input must be non-negative")
    }
    else {
        return "$" + (prin * rate * time) / 100;
    }
}
