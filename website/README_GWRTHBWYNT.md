# Gwrthbwynt / Counterpoint — v1.2.1

## Gosod / Install

1. Unzip and copy **all the files** into the root of the existing `Gwrthbwynt_Counterpoint` repository, replacing the older `index.html`.
2. Review the changes in GitHub Desktop, commit, and push when ready.
3. If not already configured: GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
4. Open the Pages HTTPS URL. Locally opening `index.html` also supports archive searching, but YouTube embedding requires a web origin; use the external YouTube links instead when opening a local file.

## Creu rhaglen / Generate a concert

Type a composer and work (e.g. `Tchaikovsky Symphony 4`, `Mozart Symphony 40`), select the exact match from the suggestions, and generate. Three original proposals use documented historical co-programming as a starting point, include a woman composer and order the works using their historical position distributions. Fallback proposals are labelled if appropriate archival companions cannot be found. The algorithm uses metadata and explicit curatorial heuristics, not AI, score analysis or music audio analysis. It can only identify works in its current archive; suggestions need human review. Geographical variety is encouraged with the known country tags, not guaranteed globally.

## Recordiadau / Recordings

Existing editorial programmes retain their curated links. New catalogue matches are assigned automatically. The generator selects musical works independently of recording availability; when the anchor is not in the recording catalogue, it remains unresolved. The expanded catalogue includes both explicitly identified Petrushka editions, Romeo and Juliet, Mozart 40, Mahler 1 and Shostakovich 5 and 7. Video descriptions and credits were researched; actual playback and regional availability have not been independently tested. When a recording is missing, use the work's recording selector to open a public YouTube search and paste a complete video URL or ID. The queue becomes available when every work has a recording. Check that each video is the full intended work and that playback is permitted. Choices last for the current page session. No videos or audio files are hosted here.

Optional in-site YouTube search: obtain a YouTube Data API v3 key in Google Cloud Console (https://console.cloud.google.com/apis/library/youtube.googleapis.com). Restrict the key to your website's HTTPS referrer and to the YouTube Data API v3. Enter it via Recording search beside the work input. It stays in memory for this page session and is not saved or committed. On generation, missing recordings are looked up automatically, and conservative title, duration and embeddability checks are applied. Automatically selected search results are explicitly labelled unverified; uncertain matches remain unresolved. No key is needed for public YouTube links or the local catalogue. Do not add a key to this repository. The site's core features need no key, no paid API, and no server. Google API search is subject to Google quotas; do not enable paid services for this prototype. API search results require user confirmation, and embedding can still be restricted by YouTube or rightsholders. Queue links depend on YouTube's current behaviour.

## Ffynhonnell / Source

`nyphil-index.js` and `nyphil-index.json` are equivalent compact transformations of the New York Philharmonic Performance History dataset, https://github.com/nyphilarchive/PerformanceHistory (CC0). The snapshot contains 15,047 programmes with work records and 13,461 distinct indexed work IDs. Programme co-occurrence counts are not counts of individual performances. The dataset is not a worldwide archive; wider archives and orchestra diversity are future development. Historic programmes are evidence, not templates to copy.

## Cymraeg

Copïa'r holl ffeiliau i wraidd y repository. Mae'r rhyngwyneb, rheolau a nodiadau curadurol yn ddwyieithog; cedwir teitlau gwreiddiol data'r archif. Nid oes angen talu na chreu allwedd API i gynhyrchu rhaglenni neu chwilio ar YouTube drwy ddolen.


## Save a named YouTube playlist (v0.8)

The Listen page now has separate controls for a single work, the full concert, a temporary YouTube queue, and saving a named playlist. The in-site player sends one video ID at a time and stops rather than silently advancing on a reported YouTube error. Continuous playback requires the YouTube IFrame API and may be affected by browser policies.

Save YouTube playlist opens a dialog with an editable title, privacy (private by default), and an explicit Google authorization button. The app uses the public OAuth client ID configured for this site, and the YouTube scope needed to create playlists. The authorized channel name is displayed. Verify it is Gwrthbwynt before confirming creation. The app creates a playlist and inserts the videos in programme order. Partial failures are reported with the link to the partial playlist; the app does not automatically repeat a write. No client secret or token is stored, and authorization is session-limited. OAuth is configured for the project owner's test account; other users can continue using the ordinary listening features without authorization. The implementation was tested with simulated service responses, but live OAuth, playlist creation and playback must still be verified on GitHub Pages.


## Playlist verification (v0.8)
The save dialog previews every video (including individual movements). It inserts with explicit playlist positions and reads the created playlist back from YouTube to verify the count, IDs and order. If the playlist is an exact prefix of the programme, the user can add the missing tail to the same playlist after rechecking its contents; otherwise inspect the playlist manually. No automatic duplicate playlist is created. API errors are shown and verification can be repeated. Live testing is still required.

## v0.9 — simplified save and home
The logo is the Home button and returns to the initial programme view without reloading or losing the session authorization or selected recordings. The playlist dialog offers one create action, requesting authorization only when needed. It verifies the selected channel against the configured channel ID / handle before any write. Privacy remains private by default, with an editable title and visibility. The video list is collapsed by default; count and order are verified after creation, with recovery options revealed only on failure. No separate browser confirmation is required.

## v1.0 — central work and flexible order
The central work appears first, second and third in the three generated programmes; the built-in programmes also vary its placement. Bilingual curatorial notes reflect the proposed order. In Listen, Change order reveals arrows to move complete works (all movements stay together). Restore order returns to the original suggestion. Playback and playlist order follow the edited sequence; the playlist title still identifies the central work, and notes are labelled as describing the original proposal after a manual reorder. The three rules remain at the top of the app.

## v1.1 — ephemeral concerts
Removed the permanent playlist creator and OAuth code from the interface. Listen on YouTube opens a temporary queue without requiring app-level Google authentication. Copy links remains available. Manual order and whole-work movement grouping remain unchanged. The optional recording-search API is separate. Earlier OAuth sections document previous versions only. Existing playlists and Google Cloud settings are unaffected.

## v1.2 — archive-first curating
Work position counts are calculated from the full indexed order of archive programme rows, only counting specific works indexed without a movement designation and excluding ambiguous repeats. All six possible orders are scored using work-position distributions smoothed by empirical genre frequencies. The selected work may naturally occupy the same position in multiple proposals; there is no forced rotation. The notes expose the actual opening/middle/closing counts. Companion selection prioritises archive co-occurrence, includes a wider archive pool for contrasts and a manually specified list of known female composers, avoids repeated companions/composers within the three proposals, and penalises repetition across the current session. Recording availability does not affect repertoire selection. Random variation within the weighted rankings supports discovery. The number of eligible works is less than the full archive; the archive is not global, gender metadata is limited to identified composers, and geographic/orchestra diversity is not guaranteed. Unresolved recordings must be selected manually or suggested through the optional recording search key. No OAuth or permanent playlists.

## v1.2.1 — bilingual identity

Restored Gwrthbwynt / Counterpoint and the original emblem in the home button; removed the tagline in both languages.
