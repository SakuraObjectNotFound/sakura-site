---
title: "How a 99% accurate filter fills a queue with good comments"
description: "With 100 ads among 100,000 comments, use a confusion matrix to estimate how many legitimate posts reach a moderator."
pubDate: "2026-12-15"
tags: ["Explainers","Statistics","AI"]
summaryZh: "十万条留言中只有一百条广告。用混淆矩阵计算管理员打开待处理列表时，会看到多少普通留言。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

Imagine a virtual doorman for the forum. Give it spam and it catches 99% of it. Give it legitimate comments and it waves 99% through. I am almost ready to hand it the delete button.

Then a moderator opens an alert. “Good article. Could you write more about databases?” How likely is a flagged comment to be spam? The two impressive percentages leave out a crucial fact. How much spam normally arrives at the door?

## Put a hundred thousand comments on the table

Suppose a forum receives 100,000 comments over a period and just 100 are spam. These are invented teaching figures, unrelated to this site’s traffic. Separate the comments by their true labels first and apply the two rates to each pile.

The first pile contains 100 pieces of spam. The filter catches 99 and misses one. The second contains 99,900 genuine comments. One percent of that pile is 999 false alarms. Now we can count the red lights together.

| Actual content | Sent to review | Passed | Total |
|---|---:|---:|---:|
| Spam | 99 | 1 | 100 |
| Genuine | 999 | 98,901 | 99,900 |
| Total | 1,098 | 98,902 | 100,000 |

The moderator sees the first numeric column. The share of real spam there is 99 divided by 1,098, about 9.02%. On average it takes about eleven red alerts to encounter one piece of spam.

Check the accuracy again. The correct calls total 99 plus 98,901, exactly 99,000. The filter really did get 99% right. The moderator just happens to be sitting in a different chair.

## A trick for choosing the denominator

I cover parts of the table with my hand. To find the fraction of spam caught, reveal only the spam row. To find the fraction of alerts that were justified, uncover only the review column. To find the fraction of all decisions that were right, use the whole table.

Those questions correspond to recall, precision and accuracy. On dashboards I like to write “real spam per hundred alerts” next to the number. The next person on duty has enough to do without guessing which denominator the chart designer had in mind.

Consider another candidate. It sleeps all day and lets everybody in. It scores 99.9% accuracy. Whenever the event of interest is rare, I invite this candidate to sit the exam too. It exposes some wonderfully useless leaderboards.

## Give the same doorman a different entrance

Suppose another entrance takes only reader reports. A tenth of the submissions there are spam. Take a fresh 100,000 comments and temporarily hold the two conditional rates constant. This time the filter catches 9,900 of 10,000 spam comments and flags 900 of 90,000 genuine ones. About 91.67% of the review queue is now spam.

The doorman has learned nothing new. The population at the door changed. That starting proportion is the base rate. A precision figure measured on reports can be an order of magnitude away from what happens when a filter sees the entire site.

Real reports may also contain different amounts of sarcasm, misunderstandings and subtle promotion. Both conditional rates deserve a fresh check when the population changes. Holding them still in this example isolates the effect of the base rate.

## When will the moderator get dinner?

Return to the original forum. At twenty seconds each, 1,098 reviews consume six hours and six minutes. The model might have scored the entire batch in an instant and still left a person working through dinner.

Suppose raising the threshold cuts spam recall to 90% and the false positive rate to 0.1%. Expect 90 real alerts and about 100 false ones. Roughly 190 reviews take about 63 minutes. Missed spam rises from one to ten. Whether the extra nine misses are worth five hours depends on the harm they do and the cost of delaying a genuine reader.

I would start in suggestion mode, sample some of the comments that passed and record appeal outcomes. Reviewing only the red column tells you how noisy it is. It leaves the missed spam out of sight.

## Sources and further reading

[Google on classification metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) · [Thresholds and confusion matrices](https://developers.google.com/machine-learning/crash-course/classification/thresholding)

[Workload in a review queue](/blog/java-classifier-operating-point/#case-java-decision-coverage) · [Reserving a review band](/blog/java-classifier-operating-point/#case-release-lab-decision-threshold-review)

## Reflections

My first addition to a moderation dashboard would be a count of people still waiting and the age of the oldest comment in the queue. Those two numbers translate a fairly abstract percentage into someone’s afternoon.

## A question to consider

With time for just 200 checks a day, how many would you reserve for comments the filter passed? How would you give infrequent new contributors a chance to appear in that sample?
