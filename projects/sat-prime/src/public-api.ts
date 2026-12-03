/**
 * `sat-prime` root entry point.
 *
 * Re-exports the secondary entry points. They must be referenced by package
 * name: a relative path would break ng-packagr's `rootDir`.
 */
export * from 'sat-prime/theme';
export * from 'sat-prime/ui';
