# My Stax case study gallery — V1.2 follow-up

Development branch only. No production merge or deployment authorized.

- V1.2: owner reported all 10 visual acceptance checks passed on December 19, 2026.
- Added 10 owner-supplied screenshots using sample/test cards; original WebP files retained, no generated app mockups.
- Desktop: Board, Goals, Today with Creative Studio, Data Health Center.
- iPhone: stacked Board, open stack, category picker.
- iPad: landscape Board and Calendar, portrait Creative Studio.
- Portfolio thumbnail now uses the actual desktop Board; icon retained in the case-study introduction.
- All case-study images expand using the existing dialog; portrait thumbnails fit without cropping.
- My Stax remains a private release candidate. No staging URLs or cloud-sync claims; natural authentication expiration is still pending. No changes to the planner app.

## Local acceptance
1. Pull development branch, run lint/build/tests/audits, then start the local preview.
2. Open homepage and /work; My Stax thumbnail shows the Board, not just the icon.
3. Open /work/my-stax-planner; verify all 10 images load with accurate headings.
4. Enlarge desktop, phone and tablet images; check Close, Escape, focus return and original image.
5. At 320px, 390px and 768px verify no horizontal overflow and readable captions.
6. Verify quote CTA, navigation and other existing case studies still work.
7. Before launch, verify quote failure handling and inspect old MyFormsVault screenshot for private data, as noted in V1.2-ACCEPTANCE.md.

Known planner UI observation: Calendar label wraps in the supplied iPhone screenshot. Address separately from this portfolio change.
