# Lost Ruins Pharaoh Sands

React Native field-atlas app for Egyptian pyramids, museums, Nile sites, and lost ruins.

## What Changed

- New `src` architecture split into `app`, `domain`, `features`, and `shared`.
- All transferred image assets were renamed under `src/assets` with new atlas/archive/remnant names.
- The default React Native sample screen was replaced with a full app experience.
- Local library state now supports saved places, saved facts, saved stories, visited sites, learned facts, personal notes, and the latest generated route.
- The map is an in-app schematic atlas, so it does not need Google Maps keys or location permissions.

## Main Features

- Discover: search and filter sites by pyramids, museums, and lost ruins.
- Atlas Map: tap schematic markers and open compact site rows.
- Field Notes: save facts and mark them as learned.
- Stories: read and save long-form travel/history articles.
- Route Lab: build a route by mood, pace, and travel company.
- Library: review saved content, visited sites, notes, and the latest route.

## Commands

```sh
npm start
npm run ios
npm run android
npm test
npm run lint
```

For iOS native dependencies after package changes:

```sh
bundle install
cd ios
bundle exec pod install
```
