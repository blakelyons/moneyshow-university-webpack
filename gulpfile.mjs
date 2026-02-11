// Import required packages (using import for ES modules)
import gulp from "gulp";
import gulpSass from "gulp-sass";
import * as sass from "sass";
import autoprefixer from "gulp-autoprefixer";
import sourcemaps from "gulp-sourcemaps";
import cleanCSS from "gulp-clean-css";
import rename from "gulp-rename";
import yargs from "yargs"; // For handling command line arguments
import {deleteAsync} from "del"; // For cleaning the dist folder
import browserSync from "browser-sync";

// Initialize BrowserSync
const bs = browserSync.create();

// Check if the build flag is passed
const isBuild = process.argv.includes("build");

const sassCompiler = gulpSass(sass);

// Paths for source and destination
const paths = {
    styles: {
        src: "sass/**/*.scss",
        dest: isBuild ? "dist/css/" : "css/", // Use 'css/' for dev, 'dist/css/' for production
    },
    maps: {
        dest: isBuild ? "dist/maps/" : "css/maps/", // Update sourcemap path based on environment
    },
    html: {
        src: "*.html", // Source HTML file in root directory
        dest: "dist/", // Destination for HTML
    },
    scripts: {
        src: "js/**/*.js", // Source JavaScript files
        dest: isBuild ? "dist/js/" : "js/", // Use 'js/' for dev, 'dist/js/' for production
    },
    images: {
        src: "images/**/*", // Source image files
        dest: "dist/images/", // Destination for images
    },
    dist: "dist/", // The dist directory
};

// Task to clean the dist folder (only used in build)
export function clean() {
    return deleteAsync([paths.dist]);
}

// Compile SASS into CSS with autoprefixer and sourcemaps for development only
export function compileSass() {
    let stream = gulp.src(paths.styles.src);

    // Initialize sourcemaps only in development
    if (!isBuild) {
        stream = stream.pipe(sourcemaps.init());
    }

    // Compile SASS
    stream = stream
        .pipe(
            sassCompiler({
                quietDeps: true, // Suppress warnings from dependencies
            }).on("error", sassCompiler.logError)
        )
        .pipe(autoprefixer({cascade: false}));

    // Write sourcemaps only in development
    if (!isBuild) {
        stream = stream.pipe(sourcemaps.write(paths.maps.dest));
    }

    return stream.pipe(gulp.dest(paths.styles.dest)).pipe(bs.stream()); // Stream only for CSS
}

// Copy JavaScript files to the dist folder without minification
export function processJS() {
    return gulp.src(paths.scripts.src).pipe(gulp.dest(paths.scripts.dest)); // No .stream() here
}

// Minify CSS only for production builds, no sourcemaps here
export function minifyCSS() {
    return gulp
        .src(paths.styles.dest + "*.css")
        .pipe(cleanCSS({compatibility: "ie8"}))
        .pipe(rename({suffix: ".min"}))
        .pipe(gulp.dest(paths.styles.dest));
}

// Serve files using BrowserSync and watch for changes
export function browserSyncServe(cb) {
    bs.init({
        server: {
            baseDir: "./", // Serve from the root directory
        },
    });
    cb();
}

// Reload BrowserSync
export function browserSyncReload(cb) {
    bs.reload(); // Only reload, don't stream
    cb();
}

// Watch files for changes and process them
export function watchFiles() {
    gulp.watch(paths.styles.src, compileSass);
    gulp.watch(paths.html.src, gulp.series(copyHTML, browserSyncReload)); // Only reload here=
    gulp.watch(paths.images.src, gulp.series(processImages, browserSyncReload)); // Only reload here
    gulp.watch(paths.scripts.src, gulp.series(processJS)); // Only reload here
}

// Copy HTML files to dist folder
export function copyHTML() {
    return gulp.src(paths.html.src).pipe(gulp.dest(paths.html.dest)); // No .stream() here
}

// Copy images to the dist folder
export function processImages() {
    return gulp.src(paths.images.src).pipe(gulp.dest(paths.images.dest)); // No .stream() here
}

// Build task to clean dist, compile SASS, process JS, minify CSS, copy images, and copy HTML (for production)
export const build = gulp.series(clean, compileSass, processImages, processJS, minifyCSS, copyHTML);

// Default task to watch files with live-reload using BrowserSync
export const watch = gulp.series(compileSass, gulp.parallel(watchFiles, browserSyncServe));
