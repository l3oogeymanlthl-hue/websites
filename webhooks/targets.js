function collectTargets(body, sites) {
    let targets = new Set()
    body.commits.forEach(commit => {
        let changes = commit.added.concat(commit.removed).concat(commit.modified)
        changes.forEach(change => {
            let i = change.indexOf('/')
            if (i != -1) {
                let target = change.substring(0, i)
                if (Object.prototype.hasOwnProperty.call(sites, target)) {
                    targets.add(target)
                }
            }
        })
    })

    return targets
}

module.exports = collectTargets
