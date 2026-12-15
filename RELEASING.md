# Releasing

1. Verify the LAB source blob and review the functional diff.
2. Run `node --check techathome-room-view.js` and `node --test tests/*.test.cjs`.
3. Require green CI and HACS validation; test a custom HACS install and rollback.
4. Create an annotated SemVer tag and GitHub release with `techathome-room-view.js` attached.
5. Promote to stable only after the release gates in `docs/VALIDATION.md` pass.
