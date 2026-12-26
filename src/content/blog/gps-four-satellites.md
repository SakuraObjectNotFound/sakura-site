---
title: "How GPS finds your phone when mobile data disappears"
description: "Estimate the range error from a receiver clock one microsecond fast, then see what a fourth GPS satellite contributes."
pubDate: "2026-12-15"
tags: ["Explainers","GPS","Physics"]
summaryZh: "接收机的钟快一微秒，测距会偏多少？从这个误差理解 GPS 定位为什么需要第四颗卫星。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

On a train in the hills, the web page stops loading but a blue dot on the map keeps moving. Then the train enters an area the phone has never downloaded. The dot sets off across a blank canvas. Exactly how much does the phone know?

Where am I? Which road is here? Is traffic moving? Those questions draw on different information. An offline map can supply roads. Under suitable conditions a satellite receiver can work out coordinates independently. A fresh traffic jam is beyond the knowledge of yesterday’s map.

## What a satellite broadcasts

Take GPS as an example. Satellites broadcast timing signals and information describing their orbits. A receiver can estimate where a satellite was when its signal left and how long the journey took. A hundred people turning on navigation nearby do not require a hundred individual replies from space.

Multiply travel time by speed to estimate distance. Light in a vacuum covers roughly 300,000 kilometres per second. That is about 300 kilometres in a millisecond and 300 metres in a microsecond. You might ignore a watch gaining a second a day. A microsecond in a ranging calculation can take you well past the other side of the street.

The clever move is to admit that the receiver clock is wrong and estimate its bias along with position. Engineers call a measurement that still contains clock bias and other errors a pseudorange. The measurement itself is quite real.

## Solve the clock problem on a single street

Flatten the world into one straight street a thousand metres long. Put a transmitter at either end and synchronise their clocks. You stand somewhere between them. Your own watch gives you a distance of 400 metres to the left and 800 to the right. The street has apparently grown by 200 metres.

Assume the only error is your clock and it adds the same distance to both measurements. Subtract 100 metres from each and you are 300 metres from the left and 700 from the right. You could also subtract one measurement from the other. The common bias disappears in the difference.

With just the left transmitter, the apparent 400 metres has several explanations. You might be 400 metres away with a good watch, or 300 metres away with a fast one. The second observation lets you tell those stories apart.

## What the fourth satellite contributes

In space there are three position coordinates to find, plus the receiver clock bias. Each satellite contributes a range relationship. A conventional standalone three-dimensional fix generally needs at least four well-placed satellites to solve for the four unknowns. Extra constraints such as a known altitude can change the problem, and phones can use other sensors too.

Where those satellites are matters. Draw two lines on paper to locate their intersection. If they are nearly parallel, a small wobble can move the intersection a long way. Cross them at a wider angle and the same wobble has less effect. Satellite geometry can amplify errors in a similar way. Tall buildings leave an inconveniently narrow strip of sky.

Glass walls also reflect signals. A reflection may add distance to just one measurement. The common error in our street exercise was easy to cancel. An individual detour is harder. Extra measurements help to check consistency without guaranteeing that every reflection will be spotted.

## What sent the dot into the next street?

Download a local map before a walk. Stop in a safe, open spot and observe the accuracy circle. Turn off mobile data and Wi-Fi while leaving location permission enabled. Walk to a visible landmark. Observe the background map, position and route instructions separately.

The phone may reuse an earlier fix, combine inertial sensors or snap an estimate to the nearest road. A network can speed up acquisition by delivering assistance data. A moving dot tells you that the whole system is still producing estimates. It tells you very little about which component supplied each step.

My favourite extra test is to stand still near a crossing for a few minutes. See whether the dot crosses the road without you. If it does, give your shoes the benefit of the doubt.

## Sources and further reading

[NASA’s GPS explainer](https://spaceplace.nasa.gov/gps/en/) · [ESA on pseudorange](https://gssc.esa.int/navipedia/index.php/GNSS_Basic_Observables) · [GPS.gov on accuracy](https://www.gps.gov/gps-accuracy)

[A millisecond on a network](/blog/bandwidth-and-latency/) · [Interpreting a fallible decision](/blog/rare-events-false-alarms/)

## Reflections

The dot has made it to the next street and the map still hasn’t caught up. “Location failed” seems a bit unfair to the dot. Then again, asking it to swear I’ve walked that far is a bit much. My shoes haven’t moved.

## A question to consider

At a familiar corner, the dot stays put in two screenshots. One has street names and the other has a blank background. What time should you compare with the screenshot time to check whether the phone is still using an old fix? Could a stale fix and an unloaded map occur together?
