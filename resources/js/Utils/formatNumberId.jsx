export function formatNumberId(value, decimals = 0, prefix = "Rp. ") {
    const number = Number(value);
    if (isNaN(number)) {
        return `${prefix}0`;
    }

    const formatted = number.toLocaleString("id-ID", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return `${prefix}${formatted}`;
}
