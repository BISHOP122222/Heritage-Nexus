export { };
const nlp = require('compromise');

function extractPotentialNames(text: string) {
    const doc = nlp(text);
    const people = doc.people().out('array');
    const properNouns = doc.match('#ProperNoun').out('array');
    const combined = Array.from(new Set([...people, ...properNouns]));
    const platformTerms = new Set(['Heritage', 'Assistant', 'Nexus', 'Family', 'Tree', 'Vault', 'Memory', 'Tribe', 'Clan', 'Rose']); // Added Rose to test exclusion

    return (combined as string[]).filter(name => {
        const cleaned = name.trim().replace(/[^\w\s]/g, '');
        return cleaned.length > 2; // Original logic also has !platformTerms.has(cleaned)
    });
}

function getKeywords(query: string) {
    const lowerQuery = query.toLowerCase();
    return lowerQuery.split(' ').filter((word: string) => word.length > 4 && !['about', 'describe', 'where', 'which', 'their'].includes(word));
}

const test1 = "who is Rose?";
console.log(`Test: "${test1}"`);
console.log(`NLP Names:`, extractPotentialNames(test1));
console.log(`Keywords:`, getKeywords(test1));

const test2 = "Tell me about Mahoro Rose";
console.log(`\nTest: "${test2}"`);
console.log(`NLP Names:`, extractPotentialNames(test2));
console.log(`Keywords:`, getKeywords(test2));
