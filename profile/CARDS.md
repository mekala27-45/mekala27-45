# Contribution squares

The [design reference](https://striped-carriage-b4a.notion.site/Github-Readme-437a8b9a2ac6804d831cdb22b9b22556) inspired the square portrait, card layout, palette and build animations. The cards use JetBrains Mono ([SIL Open Font License](FONT-LICENSE.txt)) and [Simple Icons](https://simpleicons.org/). Brand marks belong to their respective owners.

From this directory with Node.js 22 or later, run `npm ci`, `npm run build` and `npm test`. The build uses the saved snapshot and writes both themes plus the marked portions of the profile README. Cards are self-contained SVGs. A reduced-motion setting shows their final state. The portrait source is a 40 by 40 matrix of tones. The local conversion script assumes the same crop and face outline.

## Refreshing the numbers

After `npm ci`, run `npm run refresh` on a branch to fetch public GitHub data, rebuild both themes and run the tests. Review the diff before publishing. The command needs no token and does not schedule updates or push changes.

A failed request, an older calendar, incomplete search results, duplicate owned repositories, invalid star counts or missing language data stops collection before the saved snapshot changes. Build and test steps run after the snapshot is saved.

- Commit counts come from public commit search by author. PRs and issues count authored public items across states. Search indexing can lag. Stars and repository counts cover owned public non-forks. Tower heights use a logarithmic scale.
- The calendar covers GitHub's displayed weeks, including partial boundary weeks. Each streak counts consecutive nonempty days. The current streak ends on the final displayed day. The date on a card follows GitHub's UTC snapshot, which may be a day ahead of local time.
- Language percentages use the sum of GitHub language bytes in the four featured repositories, rounded by largest remainder. The four leading languages are shown individually.
- The about panel is a curated collection of commit summaries from different repositories. The hashes and dates identify the selected revisions. The header and footer are decorative animations.

Codex assisted with the implementation and checks.
