Android app (Trusted Web Activity) for the Play Store
=====================================================
The app opens https://ludo-school.netlify.app/ full screen. Game changes ship by redeploying the site;
a new Play release is only needed when the app shell itself changes.

twa-manifest.json   Bubblewrap settings used to build version 1.0.0 (versionCode 1)
Signing key         release/upload.keystore and release/KEY-PASSWORDS.txt, kept OUT of git. Back them up.

To build a new version (needs Node and a JDK):
  npm i -g @bubblewrap/cli
  cd android
  raise appVersionCode (and appVersionName) in twa-manifest.json
  bubblewrap update && bubblewrap build
Each upload to Play needs a higher appVersionCode than the last.

Site link: .well-known/assetlinks.json lists the signing fingerprints the site trusts.
It holds the upload key now. After the first upload, add the SHA-256 from Play Console
(Test and release, App integrity, App signing key certificate) to the same list and redeploy.
