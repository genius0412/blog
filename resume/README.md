# Résumé source

`resume.tex` is the LaTeX source for the résumé shown at `/resume` (served from
`public/Dohun_Kim_Resume.pdf`). Computer Modern fonts, one page.

## Rebuild

```bash
yarn resume                # rebuild and publish
yarn resume --if-changed   # only if DSIM's rounded counts moved
```

This refreshes DSIM's player and match counts (`dsim-stats.tex`, generated),
compiles with `tectonic`, and copies the PDF to `public/`. It stops without
publishing if the résumé runs past one page.

`resume.original.pdf` is the previous compiled résumé, kept as a reference/backup.
