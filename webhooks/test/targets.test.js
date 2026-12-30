const assert = require('node:assert/strict')
const test = require('node:test')
const collectTargets = require('../targets')

test('collects configured top-level sites from all commit change types once', () => {
    const body = {
        commits: [
            {
                added: ['appops/new-page.md'],
                removed: ['www/old-page.md'],
                modified: ['appops/guide/setup.md', 'unknown/page.md', 'README.md']
            },
            {
                added: ['storage_redirect/index.md'],
                removed: [],
                modified: []
            }
        ]
    }

    assert.deepEqual(
        collectTargets(body, {
            appops: 'appops.example',
            www: 'www.example',
            storage_redirect: 'storage.example'
        }),
        new Set(['appops', 'www', 'storage_redirect'])
    )
})

test('does not treat inherited site-map properties as configured sites', () => {
    const body = {
        commits: [
            {
                added: ['constructor/page.md', 'toString/page.md'],
                removed: [],
                modified: []
            }
        ]
    }

    assert.deepEqual(collectTargets(body, {}), new Set())
})
