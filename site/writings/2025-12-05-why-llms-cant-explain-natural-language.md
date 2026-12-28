---
title: 'Why LLMs Can’t Explain Natural Language: a critical reading of Chemla & Nefdt’s “No Such Thing as a General Learner"'
tags:
  - philosophy
  - linguistics
  - "class:24.900"
---

*This is the first of two essays I wrote for [24.900](http://student.mit.edu/catalog/m24a.html#24.900); this version is a revision.*
*Our first assignment asked us to read and critique a paper in contemporary linguistics.*
*I decided to pick (what was at the time) a recent pre-print,* ["No Such Thing as a General Learner: Language models and their dual optimization."](https://ling.auf.net/lingbuzz/008355)
*(Page numbers used are from v2 of the paper.)*
*While I wouldn't take the critique too seriously, I do believe this essay provides a nice summary of an important debate in the cognitive sciences, one that has fallen to the wayside as capitalists move to take advantage of further advancements in LLMs.*
*I have made some light edits for clarity.*

---

## Introduction

The surprising ability of large language models (LLMs) to learn natural language tasks with a high level of human satisfaction has caused some in the linguistics literature to wonder whether LLMs process language as we do, and whether they therefore can be used to model linguistic cognition.
In “No Such Thing as a General Learner: Language models and their dual optimization,” Emmanuel Chemla and Ryan M. Nefdt ponder what other linguists (e.g. Fox and Katzir) have called the *LLM Theory*, that LLMs can and should be interpreted as a scientific model for language learning and understanding.
Chemla and Nefdt argue from multiple angles that this theory is weak because of how LLMs, and machine learning models more generally, are designed and developed.
I find that their arguments logically follow from their first principles, but wish that they had better justified the assumptions underlying these principles.
I also wish that they had questioned not just whether the Theory is plausible, but whether it is useful, too.

## Summary

The article begins by attacking an assumption underlying the Theory: that LLMs are in some way “general learners,” machines which can succeed at any task in the context of language, given enough training.
The authors look at general learners from three angles.
First, they refute the claim that LLMs are literal "blank slates" that are unbiased towards learning any specific language.
This claim makes no logical sense, they argue, because a learner without biases cannot make generalizations: doing so requires having some initial set of assumptions about the world (Chemla & Nefdt, 2). [^1]
Second, they argue that because of the optimization process LLMs undergo, an LLM cannot be arbitrarily chosen to study how it learns a specific task.
LLMs are, after being trained, evaluated against *benchmarks*, sets of tests that evaluate an LLM’s ability after training, in order to determine whether iteration on the model’s design is worth considering (2).
This process has resulted in a pool of models *prepackaged* with a strong understanding of language, which is not useful for developing theories that describe why humans are wired for *learning* language (3).
Third, they argue that LLMs cannot be general in the sense that they acquire language in a domain-general manner, that their understanding of language cannot be separated from the rest of their cognition.
Because it is theoretically possible for a large neural network to delegate specific tasks to smaller, independent networks (the definition of domain-specificity) [^2] and because proving domain generality simply by studying behavior, as suggested by proponents of the LLM Theory, is infeasible, we currently cannot know whether LLMs are domain-general learners.
Therefore, this definition cannot be considered (4).  

The authors then step back and assert more generally that the learning process of LLMs during their training phase does not resemble that of humans in various regards.
Because benchmarks play such an important process in the development of LLMs, and those benchmarks primarily test the *behavior* of a model *after* training, the learning processes of LLMs have not been cultivated to resemble those of humans (5).
Because there are many possible learning processes that can result in any one set of observable behaviors, it is challenging to assert that LLMs learn like humans without including assessments of learning in our benchmarks.
Even so, we must be careful during optimization: too much shaping of the learning process will make it hard to argue that it is natural (6).  

The authors conclude by discussing an implication of LLMs not being general learners by exploring whether LLMs can learn “impossible languages,” ones that humans cannot, according to theories of generative grammar; the authors share evidence that complicates this matter.
While Kallini et al. finds that LLMs trained to acquire possible languages have a hard time learning impossible ones (8), the machine learning community  has found that, during training, LLMs commonly develop internal impossible languages, known in the community as "autoprompting" (8-9).
Together, these phenomena imply that if we can somehow relate the learning of LLMs to the learning of humans, that the learning process at some point diverges wildly: LLMs learn far more than humans do, and that makes them a poor model for human learning.

## Critique

In this section, I point out one aspect of the authors’ argument which they handle well, one aspect which they could improve, and one aspect which they should have expanded.  

For much of the paper, the authors take a “proof by counterexample” approach: because their opponents are making such vast generalizations about language, the authors only need to show one possible way they could be wrong to refute said generalizations.
This approach is accented by their use of figures.
Discussion of the LLM Theory requires discussion of a lot of abstract concepts in computation and linguistics; their figures do a great job of making those concepts more concrete by visualizing specific instances of concepts which go against the generalizations discussed.  

In the article, an assumption that the authors make is that the evidence in the sources they cite is strong.
Their choice to not extensively defend their sources is fine–this is a philosophy paper–until the last section of the paper regarding impossible languages.
The authors do not deeply discuss the methodology of Kallini et al. and why its results should be taken seriously. Two possible criticisms of the paper, which Kallini et al. themselves acknowledge, include testing only a single architecture of LLM and constructing impossible languages only from English datasets (Kallini et al., 14700). [^3]
This is especially concerning as Chemla and Nefdt share no work which argues the opposite side.
Nothing stops a reader from asking the counterfactual “*is* there an LLM that *does* prefer learning impossible languages?”
Lack of methodological critique is fine for all of their citations up to this point, when they are just arguing in the abstract.
However, this section marks a transition from philosophy to science: they’re trying to show the reader that the arguments that they’re making hold up in the real world.
At this point, I feel more work must be done to convince the reader that these citations are trustworthy, especially if the authors are not sharing evidence themselves.  

One aspect of the LLM Theory I think the authors should’ve addressed is whether the Theory, even if it were plausible, would be *useful*.
Machine learning as a field has few theorems and laws to understand why techniques work so well and why they fall apart when they do, and is struggling to keep pace with the rapid growth in complexity of state-of-the-art models.
Let’s assume that the LLM Theory, despite the various flaws pointed out by the authors, is a good theory in that it has strong predictive power regarding the nature of human language.
If this were the case, the LLM Theory would still be practically useless because we don’t understand how LLMs work.
All we really understand are the computational building blocks of LLMs and the behaviors they exhibit; as the authors discuss in the article, this is not enough information to determine how the behavior arises from the blocks.

## Conclusion

Chemla and Nefdt argue that LLMs are an implausible model for linguistic cognition, starting from the fact that, by their design, they cannot be general learners of language tasks, a core assumption of that model.
I assess that their reasoning is altogether solid, but would benefit from a better justification of their assumptions. 
I also suggest that the context they set also gives them the opportunity to discuss that the LLMs are not just an implausible model of linguistic cognition, but a useless one.
As LLMs continue to improve, the authors argue LLMs should take a complementary role as linguists and cognitive scientists continue to sharpen their existing tools; I am inclined to agree.

## Works Cited

Chemla, E. & R.M. Nefdt (2024). No such thing as a general learner: Language models and their dual optimization, unpublished ms. [https\://arxiv.org/abs/2408.09544](https://arxiv.org/abs/2408.09544)

Fox, D. & R. Katzir (2024). Large Language Models and theoretical linguistics. *Theoretical Linguistics*, *50*(1-2), 71-76. [https\://doi.org/10.1515/tl-2024-2005](https://doi.org/10.1515/tl-2024-2005)

Kallini, J., I. Papadimitriou, R. Futrell, K. Mahowald, and C. Potts (2024). Mission: Impossible Language Models. In *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 14691–14714. [https\://aclanthology.org/2024.acl-long.787/](https://aclanthology.org/2024.acl-long.787/)

[^1]: Note from the future: After having recently read Kallini *et al.*, I now know they argue that autoregressive LLMs do indeed have biases towards natural language built into their architecture.
Context windows take advantage of information locality, that "statistical correlations in text tend to be short range" (14699).

[^2]: Note from the future: The ["mixture of experts"](https://en.wikipedia.org/wiki/Mixture_of_experts) technique, which only grew popular after the pre-print was initially published, means that domain-specificity has gone from something that can arise naturally from training to an intentional design choice, further proving the authors' point.

[^3]: Note from the future: After having recently read Kallini *et al.*, I now find their evidence compelling.
Kallini in July 2026 [shared plans for a greater research program](https://doi.org/10.1017/S0140525X26104737) on using LLMs to explore impossible languages; I look forward to it!
