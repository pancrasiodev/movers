export default {
  plugins: {
    '@fullhuman/postcss-purgecss': {
      content: ['./src/**/*.jsx', './src/**/*.js', './index.html'],
      safelist: [
        /^col-/,
        /^d-/,
        /^g-/,
        /^row/,
        /^mb-/,
        /^mt-/,
        /^ms-/,
        /^me-/,
        /^p-/,
        /^px-/,
        /^py-/,
        /^gap-/,
        /^align-/,
        /^justify-/,
        /^flex-/,
        /^text-/,
        /^w-/,
        /^h-/,
        /^order-/,
        /^offset-/,
      ]
    }
  }
}