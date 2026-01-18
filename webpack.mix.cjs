const mix = require('laravel-mix');
const glob = require('glob');
const path = require('path');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .postCss('resources/css/app.css', 'public/css', [
        //
    ]);

// 1. Compile Core Scripts
const coreScriptFiles = glob.sync('resources/js/core/**/*.js');
coreScriptFiles.forEach(file => {
    const relativePath = path.relative('resources/js/core', file);
    const outputPath = path.dirname('public/js/core/' + relativePath);
    mix.js(file, outputPath);
});

// 2. Compile Page Scripts
const scriptFiles = glob.sync('resources/js/scripts/**/*.js');
scriptFiles.forEach(file => {
    const relativePath = path.relative('resources/js/scripts', file);
    const outputPath = path.dirname('public/js/scripts/' + relativePath);
    mix.js(file, outputPath);
});

// 3. Compile Vendor Assets
const vendorJsFiles = glob.sync('resources/vendors/**/*.js');
vendorJsFiles.forEach(file => {
    const relativePath = path.relative('resources/vendors', file);
    const output = 'public/vendors/' + relativePath;
    mix.scripts(file, output);
});

const vendorCssFiles = glob.sync('resources/vendors/**/*.css');
vendorCssFiles.forEach(file => {
    const relativePath = path.relative('resources/vendors', file);
    const output = 'public/vendors/' + relativePath;
    mix.styles(file, output);
});

// 4. Copy Fonts
mix.copyDirectory('resources/fonts', 'public/fonts');

// 5. Copy Images (if not already in public)
mix.copyDirectory('resources/images', 'public/images');

// 6. Compile SASS Files (Selective)

const compileSass = (pattern, baseDir, outputDirBase) => {
    const files = glob.sync(pattern, {
        ignore: '**/_*.scss' // Ignore partials
    });

    files.forEach(file => {
        const relativePath = path.relative(baseDir, file);
        const outputPath = path.dirname(path.join(outputDirBase, relativePath));
        mix.sass(file, outputPath);
    });
};

// Root SASS files (bootstrap.scss, colors.scss, etc.)
compileSass('resources/sass/*.scss', 'resources/sass', 'public/css');

// Page specific styles
compileSass('resources/sass/pages/**/*.scss', 'resources/sass', 'public/css');

// Plugins styles
compileSass('resources/sass/plugins/**/*.scss', 'resources/sass', 'public/css');

// Themes styles
compileSass('resources/sass/themes/**/*.scss', 'resources/sass', 'public/css');

// Core styles
compileSass('resources/sass/core/**/*.scss', 'resources/sass', 'public/css');

mix.version();
