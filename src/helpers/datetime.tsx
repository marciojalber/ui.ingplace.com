export function dateFormat(date: Date | string, locale = 'pr-BR'): string {
    return new Intl.DateTimeFormat(locale).format(new Date(date));
}