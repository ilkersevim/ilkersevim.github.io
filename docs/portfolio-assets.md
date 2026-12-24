# Portfolio asset provenance

The English CV downloads are direct PDF exports from the updated Apple Pages source documents, verified on 2026-12-23.

## App screenshots

Screenshots were re-encoded as WebP (quality 80–82) for page weight. Pixel content is unchanged from the sources below, except where noted. They illustrate the app UI; dated test runs provide execution evidence separately.

| Site asset | Source | Scope |
| --- | --- | --- |
| [`public/projects/flutter-social-feed.webp`](../public/projects/flutter-social-feed.webp) | Captured 2026-12-14 from the [live Flutter demo](https://redjadet.github.io/flutter_bloc_app/) at 390 × 844 (2× DPR): Feature demos → Social feed demo. Release web build, no debug banner. | 780 × 1688; simulated, credential-free social feed. The repository also ships a debug-build capture at `apps/mobile/assets/screenshots/social_feed.png`. |
| [`public/projects/apple-feed.webp`](../public/projects/apple-feed.webp) | [Apple feed screenshot](https://github.com/redjadet/super_demo_ios/blob/e9d65eef2a996ef82a176db09bb7a16b8e100c7a/docs/screenshots/iphone/feed-light.png), downscaled from 1206 × 2622. | 640 × 1391; iPhone reviewer feed fixture and bookmark actions. |
| [`public/projects/android-feed.webp`](../public/projects/android-feed.webp) | [Android feed screenshot](https://github.com/redjadet/super_demo_android/blob/78940311bfb1ac1c8b3048dc37e6e1efe73392f5/docs/screenshots/android/feed.png), downscaled from 1080 × 2400. | 640 × 1422; cached feed posts and offline state. |
| [`public/projects/hatirla-cover.webp`](../public/projects/hatirla-cover.webp) | Turkish Android title-screen capture from the [HATIRLA 0.1.24](https://hatirla-ka-ttan-hayatlar.en.uptodown.com/android) release screenshot set. Cropped out the Android status and navigation bars before downscaling. | 640 × 1058; the paper boat and moonlit lake on the title screen. |
| [`public/projects/react-site.webp`](../public/projects/react-site.webp) | Captured from this site at 390 × 844 in Chromium. | 640 × 1385; mobile hero. |

The live demo has no deep link to the social feed (`/#/social-feed-demo` falls back to the counter home), so the card shows the in-demo path instead.

## CV downloads

The filenames below identify the verified Apple Pages exports. Sizes and hashes refer to the public files.

| Supplied file | Public download | Pages | Bytes |
| --- | --- | --- | --- |
| `ilker Sevim Resume(CV) Flutter - Optimized.pdf` | [`ilker-sevim-flutter.pdf`](../public/cv/ilker-sevim-flutter.pdf) | 3 | 1,985,996 |
| `ilker Sevim Resume(CV) iOS - Optimized.pdf` | [`ilker-sevim-ios.pdf`](../public/cv/ilker-sevim-ios.pdf) | 3 | 1,985,854 |

Both CVs list Işık University (2006–2011) and Maltepe University (2012–2014). They describe why Inventiv kept separate native apps and identify overlapping API versions as a proposal. The personal telemetry demo documents a 60 Hz input stream and a default display update rate of 4 times per second. Both exports retain three portrait pages and the previous 61 URI links. Each adds one link to the HATIRLA game. The HATIRLA hyperlink uses the same text colour as the other project links.

Check both download links against these SHA-256 hashes after building the site.

```text
4b399f29c006de95acdfff87fcabdc84d259ff3e4abf04bdeccd3e1703a96cbb  public/cv/ilker-sevim-flutter.pdf
848954f938ad66d0397a79333b44bc99014e76ab8e13936759db922d7dd6865b  public/cv/ilker-sevim-ios.pdf
```

Professional Android experience includes Java at AMVG, Java/JNI at Triodor and Kotlin platform integrations in Flutter. The Jetpack Compose demo and React projects are personal work. The site reports 1.5 years of commercial Flutter experience and 3 years of personal Flutter development separately.

## Sharing image and website captures

[`scripts/og.html`](../scripts/og.html) is the source for the 1200 × 630 [`public/og.png`](../public/og.png). It was rendered in Chromium at that viewport size. The image uses the same Flutter-first identity, work preference and platform scope as the English page.

The [validation record](validation/2026-10-20-flutter-first.md) contains current website captures, separate from the supplied mobile app screenshots.
