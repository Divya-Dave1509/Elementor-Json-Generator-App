export interface ParsedSettings {
    colors: { title: string; color: string }[];
    fonts: { title: string; family: string; size: number; weight: string }[];
}

export const parseCSS = (css: string): ParsedSettings => {
    const colors: { title: string; color: string }[] = [];
    const fonts: { title: string; family: string; size: number; weight: string }[] = [];

    // Remove comments
    const cleanCSS = css.replace(/\/\*[\s\S]*?\*\//g, '');

    // Extract :root block
    const rootMatch = cleanCSS.match(/:root\s*{([^}]*)}/);
    if (!rootMatch) return { colors, fonts };

    const rootContent = rootMatch[1];
    const declarations = rootContent.split(';').map(d => d.trim()).filter(d => d);

    declarations.forEach(decl => {
        const [prop, value] = decl.split(':').map(s => s.trim());
        if (!prop || !value) return;

        if (prop.startsWith('--color-')) {
            const title = prop.replace('--color-', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            colors.push({ title, color: value });
        } else if (prop.startsWith('--font-')) {
            const title = prop.replace('--font-', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            const family = value.split(',')[0].replace(/['"]/g, '');
            fonts.push({ title, family, size: 16, weight: '400' });
        }
    });

    return { colors, fonts };
};

export const generateElementorSettings = (settings: ParsedSettings, logoUrl: string) => {
    return {
        system_colors: settings.colors.map((c, i) => ({
            _id: `color_${i + 1}`,
            title: c.title,
            color: c.color
        })),
        system_typography: settings.fonts.map((f, i) => ({
            _id: `typography_${i + 1}`,
            title: f.title,
            typography_font_family: f.family,
            typography_font_size: { unit: 'px', size: f.size },
            typography_font_weight: f.weight
        })),
        settings: {
            site_logo: {
                url: logoUrl,
                id: 1
            }
        }
    };
};
