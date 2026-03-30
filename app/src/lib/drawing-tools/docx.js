const additionalLines = [20000, 30000];

candleSeries.applyOptions({
    autoscaleInfoProvider: (originalRange) => {
        const res = original();
        res.priceRange.minValue = Math.min(res.priceRange.minValue, Math.min(additionalLines));
        res.priceRange.maxValue = Math.max(res.priceRange.maxValue, Math.max(additionalLines));
        return res;
    },
})