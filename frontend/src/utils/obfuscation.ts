/**
 * Simple utility to obfuscate contact information in the UI to prevent easy scraping.
 * Replaces dots and @ symbols with spans or text representations.
 */
export const obfuscateEmail = (email: string) => {
    if (!email) return '';
    return email.replace('@', ' [at] ').replace(/\./g, ' [dot] ');
};

export const obfuscatePhone = (phone: string) => {
    if (!phone) return '';
    // Replace some digits with text or just space them out
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
};

/**
 * A more advanced version that returns a React element could be used
 * but these simple string transforms or spacers are often enough to stop basic scrapers.
 */
