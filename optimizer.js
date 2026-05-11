// optimizer.js - Cache and cost optimization
const cache = new Map();

function withCache(key, generatorFn) {
    if (cache.has(key)) {
        console.log('✅ Cache HIT for:', key.substring(0, 50));
        return cache.get(key);
    }
    
    console.log('🔄 Cache MISS - calling API for:', key.substring(0, 50));
    const result = generatorFn();
    cache.set(key, result);
    return result;
}

function getCacheKey(text, feature, options = {}) {
    const textSample = text.substring(0, 150).replace(/\s+/g, ' ').trim();
    const optionsStr = JSON.stringify(options);
    return `${feature}:${textSample}:${optionsStr}`;
}

// Function to clear cache (useful for testing)
function clearCache() {
    cache.clear();
    console.log('🗑️ Cache cleared');
}

module.exports = { withCache, getCacheKey, clearCache };