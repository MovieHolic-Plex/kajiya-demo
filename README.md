# kajiya-demo

A minimal public repository that runs its CI on [Kajiya](https://kajiya.app) GitHub Actions runners.

The workflow in `.github/workflows/ci.yml` is a normal GitHub Actions workflow. The only Kajiya-specific line is:

```yaml
runs-on: kajiya-2   # instead of ubuntu-latest
```

Every job runs in a fresh, single-use VM on Kajiya's machines in Seoul and is billed per minute from a prepaid compute pack.
See the [Actions tab](../../actions) for real runs.
