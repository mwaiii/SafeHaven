# Publishing on Safe Haven

The editorial dashboard uses Pages CMS. Sign in at https://app.pagescms.org and select mwaiii/SafeHaven. Confirm the branch before editing. Saves are Git commits. Only changes merged into main are built for the public site.

## Before uploading

Keep confidential drafts, consent records, private contacts and unpublished photos outside this public repository. Turning off “Publish on save” excludes a page from the site but leaves the file and history visible on GitHub. Even a media upload can create a public file.

## Add a story

1. Choose Stories and create an entry. Choose the final title first. The filename controls the permanent link.
2. Add a short introduction, publication date, evidence dates, region, format and topic. The publication date is a display field, not a scheduler.
3. Upload an already compressed JPG, PNG, WebP or AVIF. Use a simple lowercase filename with hyphens. Check permission to republish, describe the photo, and include the original URL, credit and licence. Use a general location on the map, never someone's home.
4. Write the article with section headings. Add [1], [2] and so on beside the claims they support. List the corresponding dated sources in order with working HTTPS links. Open each link and confirm what it supports.
5. Add related page paths, for example turkana or wangari-maathai. Check your paths against published pages. A related entry can also point back to a new piece.
6. Have the editor check facts, consent and image rights. Turn on Publish on save only for approved material. Save on main to publish after the dashboard changes have been merged. On a review branch, open a pull request first.
7. Wait for GitHub Pages to finish, then check the new URL, photo, citations, search, and mobile layout. To withdraw an item, switch off publishing and save. This will not erase Git history.

## Homepage and sections

The newest featured story leads the carousel unless Homepage specifies a story path. Clear that override to restore automatic selection. Keep featured headlines and introductions short. The More stories section can surface recent entries. The profile, activity and lesson sections have separate forms.

New pages use story-, profile-, activity- or learn- followed by the filename without .md. Avoid renaming published files. Existing articles from before this dashboard remain in data.js and their original HTML files. Do not duplicate them in the dashboard.
