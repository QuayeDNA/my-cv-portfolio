# Content draft

## Hello — opening

A trader in Accra closes her stall at dusk. The last customer of the day pays by mobile money, holds up a phone with the confirmation on it, and walks away with the goods. She has the message on her own phone too — amount, reference, network — but messages can be forwarded and screenshots can be made, so what she is really doing is deciding whether to trust a sentence she cannot check. Most days it holds. The days it does not, she has already handed over the goods.

That gap — a person doing something honest, and the tool failing to meet her — is where I work. I design and build software, interfaces, and games: three trades, one habit. Start with the person in front of the thing, then earn the rest. A payment should be checkable on the phone that received it. A lesson should begin with the lesson. A game should be playable before it is explainable. If the first screen has to explain the tool, the tool is not finished.

I am David Quaye. I work from Accra as an independent product engineer and designer, which is a long way of saying I take a problem from the first sketch to the shipped build. I write the code, draw the interface and, when the problem calls for it, make the game. Not because range is impressive on its own, but because the seams between those trades are where products usually go wrong: a decision that costs nothing on paper is expensive in code, and a shortcut in the build surfaces as friction on screen. Holding all three cuts down the handoffs and the places where the idea can get lost.

MoMoBridge began with that hesitation. The obvious build was another payment gateway: route the money through a server, keep a database of transactions, charge for the privilege. What shipped was smaller and harder — an Android app that reads the payment message on the merchant's own phone, parses it locally, and answers a claim from a storefront over a stateless relay. The relay stores nothing. The phone is the source of truth. The parser covers MTN, Telecel, AT and T-CASH, and a setup wizard scans the inbox to learn sender formats it has not seen before. The result is not a dashboard. It is an answer in the time it takes a customer to put her phone away: confirmed, already claimed, or expired.

## Work — opening

Three projects follow. They differ in size and stack — a Kotlin app, a Node API, a React product — but they share one test: what happens at the moment someone depends on the thing. In MoMoBridge, that moment is a payment confirmation. In the commerce backend, it is an order that has to survive three storefronts, a wallet and a webhook. In CyberGuidance, it is a student deciding whether to ask for help.

What follows are the three cases in that order — what was in the way, what changed, and what it bought.

## Work — MoMoBridge

MoMoBridge, 2026. I designed and built the app: the claim flow, the transaction log, key management per store, and the push notifications that tell a merchant a payment was confirmed, already claimed or expired. Kotlin and Room on the device, a WebSocket client that reconnects and heartbeats without losing state, and a relay that is deliberately dumb. The interesting decision was what not to build — no central ledger, no accounts, no transaction database in the cloud. Everything that matters stays on the phone that received the message, which is also the phone that can verify it. The outcome is modest and exact: a merchant can confirm a payment before the customer leaves the counter.

## Work — Commerce backend

The commerce backend is the least visible thing I have built, and the one with the most ways to go wrong. Three storefront brands — BryteLinks, Directdata, Caskmaf Hub — run on a single Express 5 and MongoDB API. The obvious build was three backends, or one codebase copied three times. What shipped was one API with brand-aware storefronts, so an order is an order no matter which shopfront it came through, and the wallet, commissions and referrals reconcile in one place. Paystack handles the money — inline checkout, webhooks, subaccounts — which means the system treats the webhook as the truth and the browser as a rumour. The rest is bookkeeping: OTP and refresh tokens, realtime order updates over WebSocket, cron jobs for the things that have to happen on time.

## Work — CyberGuidance

CyberGuidance connects students at Takoradi Technical University with counselors. The front end carries three products in one: a student looking for someone to talk to, a counselor managing a calendar and sessions, and an admin keeping an eye on both. That is the whole design problem — the same system has to open differently depending on who is holding it, without becoming three separate products to maintain. The student side leads with finding a counselor and booking a session. The counselor side leads with the day. The admin side leads with the numbers. Conversations run in real time, over chat, audio or video, because the alternative is a student deciding that asking for help can wait until tomorrow.

## Play

Play is where I keep the work with no client and no deadline. GameHub Mobile is a games portal built for phones first: 400+ free-to-play games from the FreeToGame API, genre browsing, search, detail pages, a bottom bar your thumb can reach. The interesting part is not the catalogue; it is what happens when the API is not there. It falls back to local data and a CORS proxy, because a games site that shows a spinner is not a games site.

The Godot shader studies are the other half: small experiments in light, colour and motion that never need to become products. They are practice, the way scales are practice. Play is not a break from the work; it is where the next way of working usually starts.

## About — origin

I work from Accra. That is a fact about the work, not a limitation on it. The city is full of people building around constraints richer markets get to ignore: power that goes off, mobile-first everything, payments that arrive as SMS, phones that get shared. Designing here teaches you to subtract. If a screen only works on a fast connection with a card on file, it does not work here — and usually it did not need to be that complicated anywhere else either.

I studied computer science at the University of Ghana, built product surfaces at Studio Fold from 2020 to 2022, led design at Nyansapo through 2023, and have worked independently since. That is the structure that lets me keep the code, the interface and the game in the same pair of hands. The range is not a personality trait. It is a way of keeping the seams visible.

## About — principles

Three things I keep coming back to, all learned the expensive way.

**Subtract first.** The best version of MoMoBridge had no server. Most products arrive carrying features that exist because a competitor has them, not because a person needs them. The work is deciding what the moment actually requires.

**Make the moment trustworthy.** A confirmation is not a notification. Whether it is a payment, a booking or a lesson, the person on the other side needs to know the thing happened — not that the system tried.

**Own the seam.** Design and code are not two phases. The decisions that matter live where they meet: the parser's error state, the empty wallet, the video call that drops. Someone has to own both sides of that line, and I would rather it be me.

## Resume — the record

The short version: I have been building software for the web and for phones since 2020, first inside teams, then on my own. At Studio Fold I built product surfaces for early-stage companies across West Africa, which is where I learned how much of front-end work is deciding what not to put on the screen. At Nyansapo I led design on learning tools for secondary students, which is where I learned that a feature nobody reaches is the same as a feature that does not exist. Since 2023 I have worked independently, taking products from research through interface to deployed build.

I studied computer science at the University of Ghana. The toolkit follows the work rather than the other way round: TypeScript, React and Node for most of the web; Kotlin when the problem lives on a phone; Godot when it needs to move. What stays constant is the method — understand the constraint, build the smallest honest thing, then keep it honest as it grows.

## Contact — the invitation

If you are building something and the hard part is not the idea but the moment a person has to trust it, write to me. Tell me what is in the way and who it is in the way for. I answer within a day or two, Accra time, and I will tell you plainly if I am the wrong person for the job.

I am open to remote, hybrid and on-site work. The resume has the rest.
