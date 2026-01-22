export function toCamelCase(str: string): string {
    return str
        .replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase()) // handle spaces, dashes, underscores
        .replace(/^\w/, (c) => c.toLowerCase()); // lowercase first letter
}