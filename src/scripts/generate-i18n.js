const fs = require('fs');
const glob = require('glob');
const path = require('path');

const LOCALE_DIR = path.resolve(__dirname, '../../messages');
const LOCALES = ['en', 'vi'];

function setNested(obj, keyPath, value) {
    const keys = keyPath.split('.');
    let cur = obj;
    keys.forEach((k, i) => {
        if (!cur[k]) {
            cur[k] = i === keys.length - 1 ? value : {};
        }
        cur = cur[k];
    });
}

function stripComments(str) {
    return str.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
}

// Regex
const nsRegex = /(?:const\s+t\s*=\s*)?useTranslations\(\s*['"`]([a-zA-Z0-9_.]+)['"`]\s*\)/g;
const getNsRegex = /(?:const\s+t\s*=\s*)?(?:await\s+)?getTranslations\(\s*['"`]([a-zA-Z0-9_.]+)['"`]\s*\)/g;
const tRegex = /t\(\s*['"`]([a-zA-Z0-9_.]+)['"`]/g;

const localeData = {};
LOCALES.forEach(locale => {
    const localeFile = path.join(LOCALE_DIR, `${locale}.json`);
    localeData[locale] = fs.existsSync(localeFile) ? JSON.parse(fs.readFileSync(localeFile, 'utf8')) : {};
});

const files = glob.sync('{app,components,src}/**/*.{jsx,tsx}');
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = stripComments(content);

    const namespaces = [];
    let match;
    while ((match = nsRegex.exec(content))) {
        namespaces.push(match[1]);
    }
    while ((match = getNsRegex.exec(content))) {
        namespaces.push(match[1]);
    }

    let currentNamespace = namespaces[0] || null;

    while ((match = tRegex.exec(content))) {
        const key = match[1];
        if (!currentNamespace) continue;

        LOCALES.forEach(locale => {
            const messages = localeData[locale];
            setNested(messages, `${currentNamespace}.${key}`, key);
            console.log(`➕ [${locale}] Added key: ${currentNamespace}.${key}`);
        });
    }
});

function sortKeys(obj) {
    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }
    if (Array.isArray(obj)) {
        return obj.map(sortKeys);
    }
    return Object.keys(obj)
        .sort()
        .reduce((acc, key) => {
            acc[key] = sortKeys(obj[key]);
            return acc;
        }, {});
}

LOCALES.forEach(locale => {
    const localeFile = path.join(LOCALE_DIR, `${locale}.json`);
    const sortedData = sortKeys(localeData[locale]);
    fs.writeFileSync(localeFile, JSON.stringify(sortedData, null, 2), 'utf8');
});

console.log('✅ Done! All locales updated.');
