/**
 * Calcule et formate le taux de variation entre deux ratios (end/total vs start/total)
 * @param {number} start - valeur initiale
 * @param {number} end - valeur finale
 * @param {number} total - valeur totale de référence
 * @returns {string} taux formaté (ex: "+20%" ou "-25%")
 */


export function variationPercentage (start, end, total) {
    if (total === 0 || start === 0){
        return "N/A";
    }

    const startRatio = start / total;
    const endRatio = end / total;
    const variation = ((endRatio - startRatio)/ startRatio) * 100;

    const signe = variation > 0 ? "+" : "-";
    return `${signe}${Math.ceil(variation)}%`;
};

