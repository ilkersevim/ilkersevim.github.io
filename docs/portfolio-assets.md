# Portfolio asset provenance

The English CV downloads are direct PDF exports from the updated Apple Pages source documents, verified on 2026-12-14.

## App screenshots

Screenshots were re-encoded as WebP (quality 80–82) for page weight. Pixel content is unchanged from the sources below, except where noted. They illustrate the app UI; dated test runs provide execution evidence separately.

| Site asset | Source | Scope |
| --- | --- | --- |
| [`public/projects/flutter-social-feed.webp`](../public/projects/flutter-social-feed.webp) | Captured 2026-12-14 from the [live Flutter demo](https://redjadet.github.io/flutter_bloc_app/) at 390 × 844 (2× DPR): Feature demos → Social feed demo. Release web build, no debug banner. | 780 × 1688; simulated, credential-free social feed. The repository also ships a debug-build capture at `apps/mobile/assets/screenshots/social_feed.png`. |
| [`public/projects/apple-feed.webp`](../public/projects/apple-feed.webp) | [Apple feed screenshot](https://github.com/redjadet/super_demo_ios/blob/e9d65eef2a996ef82a176db09bb7a16b8e100c7a/docs/screenshots/iphone/feed-light.png), downscaled from 1206 × 2622. | 640 × 1391; iPhone reviewer feed fixture and bookmark actions. |
| [`public/projects/android-feed.webp`](../public/projects/android-feed.webp) | [Android feed screenshot](https://github.com/redjadet/super_demo_android/blob/78940311bfb1ac1c8b3048dc37e6e1efe73392f5/docs/screenshots/android/feed.png), downscaled from 1080 × 2400. | 640 × 1422; cached feed posts and offline state. |
| [`public/projects/react-site.webp`](../public/projects/react-site.webp) | Captured from this site at 390 × 844 in Chromium. | 640 × 1385; mobile hero. |

The live demo has no deep link to the social feed (`/#/social-feed-demo` falls back to the counter home), so the card shows the in-demo path instead.

## CV downloads

The filenames below identify the verified Apple Pages exports. Sizes and hashes refer to the public files.

| Supplied file | Public download | Pages | Bytes |
| --- | --- | --- | --- |
| `ilker Sevim Resume(CV) Flutter - Optimized.pdf` | [`ilker-sevim-flutter.pdf`](../public/cv/ilker-sevim-flutter.pdf) | 3 | 1,983,359 |
| `ilker Sevim Resume(CV) iOS - Optimized.pdf` | [`ilker-sevim-ios.pdf`](../public/cv/ilker-sevim-ios.pdf) | 3 | 1,983,318 |

Both CVs list Işık University (2006–2011) and Maltepe University (2012–2014). The summaries distinguish professional Android Java and JNI work from the personal Kotlin and Jetpack Compose demo. The AMVG job title uses the same bold black styling as the other experience headings. Removing the LinkedIn search link leaves 61 link annotations in each PDF. All six pages match the previous exports outside the corrected title.

Check both download links against these SHA-256 hashes after building the site.

```text
6aa06ed6a32f567efc3d8de9f8f4fde70191f6ffdf4d43f7c0c70216d2a99f2a  public/cv/ilker-sevim-flutter.pdf
7d5e837d09a77ee943dce8ae50fe719d983281f7aa612d6b30805c67328c2a1b  public/cv/ilker-sevim-ios.pdf
```

Professional Android experience includes Java at AMVG, Java/JNI at Triodor and Kotlin platform integrations in Flutter. The Jetpack Compose demo and React projects are personal work. The site reports 1.5 years of commercial Flutter experience and 3 years of personal Flutter development separately.

## Sharing image and website captures

[`scripts/og.html`](../scripts/og.html) is the source for the 1200 × 630 [`public/og.png`](../public/og.png). It was rendered in Chromium at that viewport size. The image uses the same Flutter-first identity, work preference and platform scope as the English page.

The [validation record](validation/2026-10-20-flutter-first.md) contains current website captures, separate from the supplied mobile app screenshots.
