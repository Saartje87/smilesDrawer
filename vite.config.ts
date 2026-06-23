import {defineConfig} from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig(({mode}) => {
    const minify = mode === 'minify';

    return {
        build: {
            minify,
            outDir:      './dist',
            emptyOutDir: !minify,
            sourcemap:   minify,
            lib:         {
                entry:    './app.ts',
                formats:  minify ? ['umd'] : ['es'],
                name:     'SmilesDrawer',
                fileName: (format) => {
                    if (format === 'es') {
                        return minify ? `smiles-drawer.min.mjs` : `smiles-drawer.mjs`;
                    }

                    if (format === 'umd') {
                        return minify ? `smiles-drawer.min.js` : `smiles-drawer.js`;
                    }

                    return minify
                        ? `smiles-drawer.min.${format}`
                        : `smiles-drawer.${format}`;
                },
            },
        },
        plugins:   minify ? [] : [dts({outDirs: ['./dist/types']})],
        publicDir: false,
    };
});
