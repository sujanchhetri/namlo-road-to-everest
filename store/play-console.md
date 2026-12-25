# Google Play guide

Rules checked on 25 December 2026.

## 1. The upload key (once)

Do this on your own computer. Never share the key file or its password with anyone, including in a chat. `keytool` comes with Java: install Temurin JDK 17 from adoptium.net if the command is not found.

Windows, in PowerShell:

    keytool -genkeypair -keystore "$HOME\namlo-upload.jks" -alias namlo -keyalg RSA -keysize 4096 -validity 10000

macOS or Linux: the same, with `~/namlo-upload.jks`.

It asks for a password (make a long one in your password manager; nothing shows as you type), then your name and so on. Type `yes` at the end. The alias must stay `namlo`.

**Back it up** before going on: the `.jks` file in two places that are not this computer (say, a password manager attachment and an external drive), and the password in your password manager. Never put it in the repo.

**Add it to GitHub.** Copy the key as text:

    [Convert]::ToBase64String([IO.File]::ReadAllBytes("$HOME\namlo-upload.jks")) | Set-Clipboard

(macOS: `base64 -i ~/namlo-upload.jks | pbcopy`. Linux: `base64 -w0 ~/namlo-upload.jks`.)

On GitHub: the repo, Settings, Secrets and variables, Actions, New repository secret.

| Name | Value |
| --- | --- |
| `ANDROID_KEYSTORE` | paste the copied text |
| `ANDROID_KEYSTORE_PASSWORD` | the password |

Then copy something else, and clear the clipboard history (Windows key + V) if you use it.

If the upload key is ever lost, Google can reset it for Play. Nothing can restore it for the APK on GitHub: players would have to uninstall first.

## 2. Build the bundle

Actions, Build apps, Run workflow, on `main`. When it finishes, download the `namlo-play` artifact and unzip it to get `Namlo-play.aab`. It is missing if the secrets are not set. The bundle is never added to the GitHub release.

The versionCode comes from the version: major x 1,000,000 + minor x 1,000 + patch, so 1.0.0 is 1000000. Play never accepts the same number twice, even for a test, so raise the version for every upload.

## 3. Create the app

Play Console, Create app. Name, language, Game and Free are in [listing.md](listing.md). Then work through the Dashboard's setup list.

### App content answers

| Section | Answer |
| --- | --- |
| Privacy policy | https://sujan.najusdigital.com/namlo-road-to-everest/privacy.html |
| App access | All functionality is available without special access |
| Ads | Yes, my app contains ads |
| Advertising ID | No. The permission is taken out of the bundle, and the build checks that |
| Government, financial, health, news | None of these |
| Data safety: collects or shares required user data types? | Yes, because of AdMob. See below |

Data safety answers for AdMob, from [Google's own list](https://developers.google.com/admob/android/privacy/play-data-disclosure). Each one is collected and shared, not optional, and used for advertising, analytics and fraud prevention:

| Type | Why |
| --- | --- |
| Location: approximate | worked out from the IP address |
| App activity: app interactions | app launches, taps and video views |
| App info and performance: crash logs, diagnostics | the ads SDK reports on itself |
| Device or other IDs | the app set ID. The advertising ID is not used |

Data is encrypted in transit: Yes. Saves stay in the app's own storage and are not part of this. Android's own backup goes to the player's Google account, not to you.

### Content rating (IARC)

Category: Game. Answer what the form asks, using these facts:

| Topic | In the game |
| --- | --- |
| Violence | Yes, mild cartoon. You jump on animals to knock them out, and bosses have hit points. Nobody dies, and bosses walk away |
| Blood, gore, realistic weapons | None. The red flecks when you are hit are pieces of the mask |
| Fear | Mild: a masked dancer with fangs, falls and an avalanche. The story tells of a climber who broke his leg long ago |
| Sexual content, bad language, drugs, alcohol, tobacco | None |
| Gambling, or random items for money | None |
| Purchases with real money | None. The rupees are only a score, and the village shop takes only marigolds picked in the game |
| Players talking to each other, sharing location or content | None |

### Target audience

Suggested: 9-12, 13-15, 16-17 and 18+. The cartoon look appeals to children, and Google judges that for itself whatever you tick. Choosing under 13 means following the Families policy. It asks for ads that suit children: no personalised ads, and only from an ads SDK that Google has certified for families. The bundle treats every player as a child (`AdsPlugin.java`), and mediation with other ad networks must stay off in AdMob. It is your declaration, so tick only what you mean.

## 4. Ads

Only the Play bundle has ads. The website, the desktop apps and the APK on GitHub do not, and the build stops if the APK contains the ads SDK. All ads are rewarded: the player always asks for one, and no ad starts by itself:

| Where | Reward |
| --- | --- |
| Village shop | 25 marigolds, five a day |
| A stage finished | the marigolds of that run again, for the shop |
| Daily gift on the map | 30 marigolds instead of 10 |
| Lost to a boss | one extra heart for the next try |
| A delivery too late | 15 more seconds, once |
| Lost in the boss rush | one second chance |


- The AdMob IDs are at the top of `src-tauri/ads/android/build.gradle.kts`.
- Never tap your own real ads, and ask testers not to: AdMob can close the account. For testers, tick **Test ads** when you start Build apps.
- `app-ads.txt` belongs at the root of the website named in the Play listing: `sujan.najusdigital.com/app-ads.txt`.
- After the app is on Google Play, link it in AdMob: Apps, the app, App settings, Add store.

## 5. Test, then release

**Internal testing** (up to 100 people, no waiting). Testing, Internal testing, Create release. Keep Google's own signing key when it offers Play App Signing. Upload the `.aab`, paste the release notes, add your own Gmail to the testers, and install from the link. Check sound, touch buttons, both orientations, the Back gesture, Privacy policy, and that a checkpoint survives closing the app. Uninstall the GitHub APK first, because it has a different signature.

**Closed testing.** Finish the store listing and App content first, because this one is reviewed. Create the release, choose countries, add testers by email list or Google Group, and send them the opt-in link.

A personal account made after 13 November 2023 needs **at least 12 testers opted in for 14 days in a row**. Internal testers do not count. If someone leaves and you drop below 12, the run is broken, so ask 15 to 20 people. Ask them to really play, and keep notes of what they say and what you change: Google asks about it.

**Production.** Dashboard, Apply for production. Answer the questions from your notes and wait for the review. Then create the production release with the newest bundle and choose countries.

Older personal accounts and organisation accounts can skip the 12 testers.

## 6. After release

- Play and GitHub copies are signed differently, so one cannot update the other.
- Android is starting to require that apps installed from outside Play are registered too: Brazil, Indonesia, Singapore and Thailand since 30 September 2026, everywhere in 2027. In Play Console, check Android developer verification, and register the key used for the GitHub APK as well.
- From 1 February 2027 updates without 16 KB page support are refused, and the target API level rises each August. The build stops if the 16 KB check fails or the target is below 36. Raise that number in `apps.yml` when Google does.
