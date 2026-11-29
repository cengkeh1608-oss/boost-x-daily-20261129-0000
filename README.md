# Boost make.fun's newest posts on X — 29 Nov 2026

Entry for make.fun bounty `boost-x-daily-20261129-0000` ($100, top 50 paid).

## The posts

Up to 4 posts from X account [@0xfyc](https://x.com/0xfyc), each a quote of (or direct
reply to) a different @makefunai post from the floor post
[2126464138864152907](https://x.com/makefunai/status/2126464138864152907) onward.
Every post carries `make.fun` or `@makefunai` plus one of our play codes
(`makefun-moped-basil-burrow`, `makefun-monarch-gecko-cinnamon`,
`makefun-feather-sequin-rapids`, `makefun-chestnut-crab-fiddle`).

Drafts (exact texts) are in `../hidden/post-text.txt` in the workdir; the live post
addresses are listed in `POSTS.json`.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`, where the gate reads it. Test locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Rules that matter

- One of our posts per @makefunai pool post; quote via Repost → Quote, or Reply
  directly on the pool post (never a reply to someone else's reply).
- Never like, repost or quote our own posts — that disqualifies the entry.
- Keep every post public until the results are out. Deadline 29 Nov 2026 13:00 WIB.
- Score: likes + 2× reposts + 2× quotes per post, summed over all posts.
