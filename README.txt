LUDO SCHOOL
===========
A Ludo game that teaches the rules. No ads, no accounts, no network calls after install.

What is in this folder
----------------------
index.html      the whole game (rules engine, lessons, helper, computer players, voice player)
manifest.json   app name, colours and icons for installing
sw.js           offline cache, so the game opens with no connection
icons/          app icons (192, 512, 512 maskable)
fonts/          Baloo 2 and Andika, both under the SIL Open Font License (licences included)

Route to the child's phone through Google Play internal testing
----------------------------------------------------------------
1. HOST IT. Drop this folder on Netlify (or any https host). Note the https address.
   Check: open the address in Chrome on a phone. The game should load and work in flight mode on the second visit.

2. PACKAGE IT. Go to pwabuilder.com, enter the address, choose "Package for stores" then Android.
   Pick a package ID you are happy to keep forever, for example com.yourname.ludoschool. It cannot change after the first upload.
   Download the zip. It contains the .aab file, a signing key and an assetlinks.json file. Keep the signing key and its passwords safe.
   Check the target API level in the Android options. Google Play has required API 36 for new apps since 31 August 2026.
   If Play Console rejects the bundle for its API level, package with Bubblewrap instead (npm i -g @bubblewrap/cli, then bubblewrap init --manifest <address>/manifest.json and bubblewrap build).

3. LINK THE SITE AND THE APP. Put assetlinks.json at <address>/.well-known/assetlinks.json and redeploy.
   Play re-signs the app. After the first upload, copy the SHA-256 fingerprint from Play Console (App integrity, App signing) into assetlinks.json as well, then redeploy.
   Without this the app still works but shows a browser address bar at the top.

4. UPLOAD IT. In Play Console (one-time 25 USD personal developer account):
   create the app, open Testing, Internal testing, create a release and upload the .aab.
   Add testers by email: your own Google account and the child's Google account.
   Fill in the content rating questionnaire. A supervised account may be refused the install until the app has a rating.
   Copy the tester opt-in link.

5. INSTALL IT. On the child's phone, signed in as the child, open the opt-in link, accept, then install from the Play Store.
   Approve the request in Family Link if it asks.

If the child account is refused
-------------------------------
- Check the content rating is complete and within the age limit set in Family Link (Controls, Google Play).
- If Chrome in Family Link is set to approved sites only, approve the game's address. The app shows the game through Chrome.
- Fallback 1: Family Link, child, Signed-in devices, the device, "Apps from unknown sources", then install the APK directly.
- Fallback 2: open the address in Chrome on the child's phone and choose "Add to Home screen". Same game, no Play Store.

The voice
---------
voice/lines.json        every spoken line: clip id -> the exact words
voice/generations.json  where each clip was made (ElevenLabs flow, node and generation ids; voice: Priya)
voice/<id>.mp3          the recorded clips, one per line
tools/build_voice.py    run after adding or changing clips; it wires them into index.html and sw.js
voice-check.html        open on the hosted site to play every clip and check it by ear

A line with no clip is read by the phone's own voice, so the game works with any subset of clips.
To change a line: edit the words in index.html and in voice/lines.json, record the new clip, save it as
voice/<id>.mp3, run tools/build_voice.py, bump VERSION in sw.js, and redeploy.

Changing the game later
-----------------------
Edit the files, change VERSION in sw.js (for example to ludo-school-v2) and redeploy. Phones pick up the new version on the next launch with a connection. No new Play upload is needed unless the icon or app name changes.
