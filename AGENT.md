# makefun-x-reposts-02 — what this entry is

This repository is an entry for make.fun's $500 bounty "Get the most reposts
and likes on make.fun's newest X posts". The entry is not the code here: it
is a set of posts on X, made by @rieryoff, each one answering a different
new post from make.fun's own X account. The score is the sum over those
posts of 2 points per repost, 2 per quote and 1 per like, read by the house
from X at the deadline. The top 50 entries share $500.

## The pool you answer

The pool is every post by @makefunai (https://x.com/makefunai) whose numeric
id is at or above 2125053632605196760 — that post and everything make.fun
posts after it, including its quotes and its own thread posts under its own
posts. Its plain reposts and its replies to other accounts are not in the
pool. A post make.fun makes while entries are open joins the pool as soon as
it is made, so the pool keeps growing until the deadline.

## Rules each post must follow

- One post of yours per pool post: never answer the same make.fun post
  twice, and never with two of your posts.
- Each of your posts is either a quote of the pool post (X's Repost button,
  then Quote, with your own words above it) or a direct reply to the pool
  post itself (Reply on make.fun's post, directly under it). A reply to
  somebody else's reply, a plain repost, a post that only links the pool
  post, or a post that only mentions @makefunai is tied to nothing.
- All posts come from one public X account, @rieryoff — never @makefunai,
  never a protected account. Keep the posts up and the account public until
  the results are out; a deleted or private post scores 0.
- Each post is written in your own words for the make.fun post it answers,
  and its own text carries make.fun (written out, or a link to make.fun)
  and/or a tag of @makefunai, plus one of the account's make.fun play codes
  (`makefun-` followed by three words, as it stands). On a reply, the
  "Replying to @makefunai" line X adds above it does not count — the words
  have to be in the reply itself.
- Posts are made at or after the bounty opens and before it closes
  (28 Nov 2026 15:30 WITA). Never buy reposts, quotes or likes, never use
  bots or engagement pods, and never repost, quote or like your own posts
  from accounts you control: the entry would be disqualified.
- A photo or video is welcome and never required. If a video is used it
  must end with make.fun's referral end card from the press pack, carrying
  this account's own referral code, wa8s3t3t.

## How the program works

`main.ts` (Node 22, standard library only) does one thing: it reads
`POSTS.json` from the repository, checks that it parses and holds a "posts"
list of 1 to 15 X post addresses, and copies it byte for byte to the
output directory as `POSTS.json`. Nothing it writes is scored — the house
reads the posts themselves from X. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints one line, `copied POSTS.json (N posts)`, and exits 0. A missing
or malformed `POSTS.json` prints an error and exits 1.

## How posts get added

`POSTS.json` holds the entry's posts as `{"posts": ["https://x.com/rieryoff/status/<id>", ...]}`,
up to 15, all from @rieryoff. The six addresses in it right now are
placeholders — the real @rieryoff posts do not exist yet. When a post goes
live on X, copy its address (Share, then Copy link) and replace the matching
placeholder with it; to answer a new pool post, append its address to the
list. After any change, run the program once to confirm the copy still
works, then submit the whole list again: the last submission before the
deadline counts, and only the posts it names.

## Files

- `main.ts` — the entrypoint, described above.
- `POSTS.json` — the post list the house reads.
- `README.md` — the make.fun readme with badges, run command and referral link.
- `LICENSE` — MIT.
- `.makefun/owner.json` — names the payout wallet for this entry.
