---
title: "AI Doesn't Have Bad Taste. It Has Everyone's Taste. That's Worse."
date: 2026-06-15
thumb: "waifu.jpg"
tags:
    - AI
    - creativity
    - art
---

![xlarge](/blog/assets/img/slop_sky.jpg)

For the past three years I've been using some form of generative AI almost everyday, a lot of my work has been revolving around these models. From earth observation applications and lately to video games and art installations, I'm now in the position of creating with (and thinking about) AI in the creative space.

Along the way I've met a lot of different people with different opinions. From the AI bro evangelist to the academic doomer, everyone has different views around what society will be like now that we commodified intelligence.

But with every new discussion I have there is one subject that I don't hear about as often: **culture**.

## What even is bad taste?

Bad taste is an achievement. It means someone, somewhere, made a choice you disagree with. The airbrushed wizard on the side of a van is a decision. There is a person behind it, and that person wanted something, and you can feel the wanting even when you hate the result.

You can argue with bad taste. You can be converted by it. Half the things I love now I found ugly the first time, because someone with a point of view kept insisting until I saw what they saw.

And that's the thing about taste: it doesn't really live inside a single person. It belongs to a particular room of people at a particular moment — the things they champion, argue over, and look down on. Move it a hundred years either way, or a few thousand miles sideways, and the verdict changes. Taste is also a way of belonging: when you say something is good or tacky, you're placing yourself among the people who'd agree. It's how a group marks who's inside and who isn't. Good taste is partly just knowing the password for the room you're standing in.

A language model has never stood in any room. It has never insisted on anything in its life.

![xlarge](/blog/assets/img/slop_pointing.jpg)

## What a model actually gives you

Strip away the magic and a generative model is doing one thing: predicting the most likely next piece. The most probable token. The most plausible pixel given every pixel before it. It is, very literally, an averaging machine pointed at the entire internet.

When you ask it for a fantasy landscape, it doesn't paint *a* fantasy landscape. It paints the center of mass of every fantasy landscape it was ever shown. When you ask it to write an opening line, it returns the line that sits closest to the middle of ten million opening lines.

The output isn't wrong. It's the opposite of wrong. It's the most right-on-average thing that could possibly exist, which is a different and much stranger quality.

![xxlarge](/blog/assets/img/slop_machine.jpg)

## The shape of latent space

Here's the same idea with the machinery showing.

Every image a model was ever trained on, every sentence, gets turned into a point in an enormous mathematical space — hundreds, sometimes thousands of dimensions, one axis for each subtle feature the model learned to track. This is the *latent space*. Things that resemble each other land near each other: cats cluster with cats, sunsets with sunsets, a noir detective sentence sits a measurable distance from a fairy-tale one. Meaning turns into geometry, and "similar" literally becomes "close."

![xlarge](/blog/assets/img/slop_variations.jpg)

The crucial thing is that this space is not filled evenly. It's lumpy. There are dense, crowded regions where ten million near-identical examples piled up — the well-lit portrait, the clean product shot, the competent fantasy landscape — and there are vast sparse stretches where almost nothing lives, because almost nobody ever made that particular thing.

When a model generates, it drifts toward the dense regions. That isn't a flaw, it's the definition of "most probable": it samples from where the data is thick, because thick is where it's confident. It moves to the center of the cloud.

And the center of the cloud is exactly the average we started with. "Everyone's taste" isn't a figure of speech — it's a coordinate. It's the densest point in the space, the spot the most examples voted for. Whatever you were hoping to find that felt original lives out at the sparse edges, in the regions the model is least sure about and therefore least likely to visit. The tails of the distribution are also the frontier of the latent space, and the model is built to walk away from the frontier, back toward the crowded middle, every single time.

## Everyone's taste is no one's taste

There's a well-worn result in psychology: if you take a hundred faces and average them into one composite, people rate the composite as more attractive than almost any of the individual faces. Symmetry, smoothness, no surprises. The average face is gorgeous.

It's also impossible to remember. You've seen it ten thousand times — in stock photos, in ads, in the vague handsome nobody on a billboard — and you could not pick it out of a crowd to save your life. It is beautiful and it is nothing, because it belongs to no one.

That is what a model hands you, every single time. Not bad taste. *Everyone's* taste, blended down to a paste so smooth it has no grain left to catch on. Competent, pretty, frictionless, and gone the second you look away.

And it's not just faces. Ask for a story and you get the average arc: the reluctant hero, the second-act stumble, the twist you clocked on page two. Ask for a logo and you get the average idea of "good design": the rounded sans-serif, the soft gradient, the landing page that could be selling a bank or a juice cleanse with equal conviction. Same smoothness, same nothing, all the way down.

This is what I mean when I say these models produce *mean* culture — and I mean it in both senses at once. The statistical mean, the dead center of the distribution. And the meaner sense too: small, hedged, averaged-down, agreeable to a fault. This is why "slop" is the right word and "bad" is the wrong one. Slop isn't offensive. Nobody's mad at the wizard on the van anymore. Slop is what you get when every edge has been sanded off in pursuit of the most agreeable possible result — and agreeableness, it turns out, is the least interesting thing a piece of work can have.

## Why the mean is worse than the floor

Bad taste gives you something to push against. The mean gives you nothing.

When a person makes something with real conviction, they're betting on a direction. They're saying *this* matters more than *that*, and the cost of being specific is that they might be wrong, and the reward is that if they're right it could only have come from them. The model never takes that bet. It can't. Its entire job is to hedge — to land in the spot where it's least likely to be called out, which is precisely the spot where it's least likely to be loved.

![xxlarge](/blog/assets/img/slop_writing.jpg)

The cruel part is that this floor is *high*. The average is genuinely good now. Good enough for the thumbnail, the placeholder, the first draft, the background music nobody was going to pay attention to anyway. Good enough that it's quietly eating all the work that used to be done by people who were also just hitting the average — and who, occasionally, by accident or stubbornness, missed it in an interesting direction.

## Cultural gravity

Here's the part that actually keeps me up.

The mean isn't static. Every model is trained on what came before it, and more and more of what comes before it is the output of the last model. The internet is filling with the average, and the next average is computed from *that*. Feed a system its own midpoint long enough and the whole distribution starts to collapse inward. Researchers have a clinical name for it — model collapse — but I think of it as cultural gravity. Everything drifts toward the center because the center is now the thing being measured.

![xlarge](/blog/assets/img/slop_factory.jpg)

The tails are where culture actually lives. The weird regional thing, the genre that three hundred people care about too much, the mistake that becomes a movement. Those are the parts that don't survive an averaging pass. And we've built a machine that runs the averaging pass continuously, at planetary scale, on everything we make.

You can already watch it happen. A whole generation of content — the AI brain rot, the infinite samey thumbnails, the videos that reference nothing but other videos — is culture eating its own average and serving it back, faster every cycle. I think this is the most important thing happening to creative work right now, and it's what I want to spend the next few posts pulling apart.

## So why do I still use it

Because the model isn't the enemy. The mean is a tool, and an incredible one, as long as you remember it's the *starting* point and never the finish. The thing it cannot do — will never do, by construction — is have a point of view. It can't want something specific badly enough to be wrong about it in public.

Rick Rubin has a line in *The Creative Act* that I keep coming back to: ideas are like clouds drifting past overhead, and the artist's whole job is to notice one and pull it down before it moves on to someone else. A model can't look up. It has no sky. All it has is the rain that already fell — every idea that already landed and pooled together on the internet — and it hands you the puddle, averaged. The clouds are still up there. Catching one is still entirely a human act.

That part is still ours. It's the only part that was ever ours. The model will hand you everyone's taste for free; the work is having the nerve to throw most of it away and keep the one weird thing that's only yours. The tools made everyone a director overnight, with no film school — and it turns out the hard part was never *can you make it*. It's *do you know what you want*. Most people don't. That's the actual skill gap, and it's where this whole series is headed.

So this is post one of a few, written alongside a talk I'm giving on creativity in the age of AI. Over the next couple of months I'll dig into the stuff I only gestured at here: why brain rot is the natural aesthetic of a closed loop, why we'll be remembered by six-fingered hands, and what it actually looks like to direct these tools instead of being averaged by them. I'll be using them the whole time, because I think the only people who get to complain about slop are the ones still bothering to make something that isn't.

If you'd rather watch than read, the talk this grew out of is [here](https://youtu.be/YCPAIg7RUq8). Otherwise — more soon.
