export function iconGenerator(conditionId) {
    if (!Number.isInteger(conditionId)) return 'background-no-icon';
    if (conditionId === 800) return 'background-sun';
    if (conditionId >= 801 && conditionId <= 803) return 'background-sun-behind-cloud';
    if (conditionId === 804) return 'background-clouds';
    if ((conditionId >= 502 && conditionId <= 504) || conditionId === 522) {
        return 'background-hevy-rain';
    }

    switch (Math.floor(conditionId / 100)) {
        case 2:
            return 'background-thunderstorm';
        case 3:
        case 5:
            return 'background-rain';
        case 6:
            return 'background-snow';
        case 7:
            return 'background-mist';
        default:
            return 'background-no-icon';
    }
}
