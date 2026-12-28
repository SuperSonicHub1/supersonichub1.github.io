---
title: "What features does “-ment” select for? A morphosemantic approach"
tags:
  - linguistics
  - logic
  - proposal
  - "class:24.900"
---

*This is the second of two essays I wrote for [24.900](http://student.mit.edu/catalog/m24a.html#24.900).*
*Our second assignment asked us to propose a novel research program in linguistics.*
*One open problem in linguistics that really caught my eye during the class (in part because of how foundational it is!) is that we lack a sophisticated theory of how morphemes and affixes come together.*
*At minimum, a practical theory of [morphological derivation](https://en.wikipedia.org/wiki/Morphological_derivation) (what I refer to below as [selection](https://en.wikipedia.org/wiki/Selection_(linguistics))), one which renders deriving new morphemes rote, is still an open exposition problem; the Wikipedia page is horrible!* 
*Looking back at this proposal, I would be interested to see if large language models, especially ones like BERT which do masked token prediction, could help in shining a light on this problem.*
*I have made some light edits for clarity.*

---

## Background

It is alluring to think of affixes—think “-able,” or “un-”—as functions that take a single morpheme as input and output their merger.
For example, “government” can be thought of as the application `-ment(govern)`, where `-ment: Verb → Noun` and `govern: Verb`.
Thanks to logicians and mathematicians, the language of functions is quite rich, with many applications (no pun intended) in morphology.
However, the standard function notation I use here, which implies that any verb can be merged with “-ment,” encodes a half-truth: only *some, not all*, English verbs merge with “-ment.”
For example, the word “walkment” is ungrammatical, even though “walk” is, in appropriate contexts, a verb.
This phenomenon, morphemes being picky about what they merge with, is known as *selection* in syntax when discussing predicates; I will use that same word here. [^3]
Instead of being a *total* function, `-ment` is actually a *partial function*: it has some *subset* of `Verb` as the domain.
To notate this, logicians typically notate partial functions using the “harpoon”: `-ment: Verb ⥛ Noun`.
We do this because we have a general idea of what words “-ment” can merge with (merging it with a noun, for example, is obviously wrong), but not a mathematically precise one. 
Because partial functions are not total, we lose much of our rich language, most importantly composition.
We could pretend that affixes are total for the sake of our theory, but our theory is still too brittle to be useful because there are so many verbs that don’t merge with “-ment.”
Therefore, it is pertinent that we find the subsets which morphemes like “-ment” merge with such that we can confidently state their definitions as total functions.
However, finding the subset of words that “-ment” merges with is quite hard, although some have tried in earnest (Flickinger *et al.*, 2014).
Testing whether every English verb ever spoken or written can merge with “-able,” let alone the thousands of other affixes we have, is a path to madness due to combinatorial explosion, and will never be able to keep up with the evolution of English.

## Hypothesis/Methodology

In this study, I aim to find a better theory for the merging of affixes with other morphemes, one that is fine-grained enough that approximating affixes as total functions makes sense, and gives us true predictive power.
To resolve the conundrum described above, **I propose we borrow the concept of features from phonology to describe the domain of an affix**.
Features have the right level of expressiveness required for this kind of project: they are much more fine-grained than parts of speech alone and much more coarse than individual morphemes.
Because features should connect to well-understood linguistic functions, we should be able to explain why “walkment” is not a word, even though “walk” is a verb: one possible theory, for example, is that “walk” is an intransitive verb while verbs like “govern”  and “empower” are transitive.
This framing (seeing affixes as manipulating features instead parts of speech) also makes affixes in some sense “generic”: when “en-,” for example, merges with “power” to form “empower,” some aspects of “power” are lost (it is no longer a noun), some are gained (it is now a verb), and some aspects are kept (“empower” semantically still has much to do with power).
Stated another way, my theory of features states that **affixes select for specific features in morphemes, and then *modify them***.
All of this, of course, presupposes one has a strong set of morphological features and a dataset which makes great use of those features.
Morphological ontologies already exist: the most popular one I’ve found is UniMorph (Sylak-Glassman, 2016).
However, most lexicons using UniMorph, like, for example, MorphyNet (Batsuren *et al.*, 2021), pull their morphological data from sources like Wiktionary, which, while detailed, do not typically contain enough information to distinguish morphemes for this project: they are very focused on the syntactic purposes of these words.
For example, “govern” and  “kill” are both transitive, but “killment” is not a word.
I believe grammatical aspects, while undoubtedly important to merging[^1], do not give us a detailed picture to consider the paradigm shift.  

I propose, then, that we need a set of morphological features which captures the *semantics* of a word (as in, what it means).
UniMorph does contain some features in this regard, like lexical aspect, animacy, and comparison, but they are poorly annotated for current English language datasets.
Furthermore, I don’t think these features alone are enough to make the distinction between “govern” and “kill,” which, for example, are both activities in the lexical aspect framework.
To create this new set of “morphosemantic” features, I will conduct a survey of a few dozen highly popular English affixes (in terms of frequency of derivation in a lexicon like MorphyNet) and distill them to a set of “semantic primes” (Sadow and Mullan, 2020).
While doing this, I will pay especially close attention to how affixes compose.
For example ”\[en-power\]-ment” is a word but “\[en-body\]-ment” is not, even though “embody” is grammatical [^2]; examples like this give further credence to my theory that affixes generically modify the morphemes they select for.
The study would likely encompass the review of many dictionaries, including WordNet, Wiktionary, and Oxford English.

## Significance

This problem’s significance is challenging to state because it is a fundamental problem in morphology and syntax.
We have few strong predictive theories for how words are derived from affixes in English, even though it’s such an important part of speech.
An ontology and dataset like mine could lay the groundwork for a statistical modeling of merging: one could, for example, use a classifier like random forests to determine if a word’s features would cause it to merge with “-ment.”
Random forests are particularly intriguing because we have very good theories for interpreting their outputs, so they could potentially be useful for finding patterns in merging that couldn’t otherwise be found by a skilled researcher.
They would also enable us to verify whether my theory is strong by creating new words not seen in our lexicon and verifying their existence in, say, social media posts.

## References

* Flickinger, Dan, Bender, Emily M. and Oepen, Stephan. 2014\. Towards an Encyclopedia of Compositional Semantics: Documenting the Interface of the English Resource Grammar. Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC-2014).  
* [The Composition and use of the Universal Morphological Feature Schema (Unimorph Schema)](https://unimorph.github.io/doc/unimorph-schema.pdf), John Sylak-Glassman, Johns Hopkins University, pages 1-79, 2016\.  
* [MorphyNet: a Large Multilingual Database of Derivational and Inflectional Morphology](https://aclanthology.org/2021.sigmorphon-1.5/) (Batsuren et al., SIGMORPHON 2021\)  
* Sadow, L., Mullan, K. (2020). A Brief Introduction to the Natural Semantic Metalanguage Approach. In: Mullan, K., Peeters, B., Sadow, L. (eds) Studies in Ethnopragmatics, Cultural Semantics, and Intercultural Communication. Springer, Singapore. [https\://doi.org/10.1007/978-981-32-9983-2\_2](https://doi.org/10.1007/978-981-32-9983-2_2)

[^1]: One will never see a word like “governsment,” for example, because “-ment” only merges with unconjugated verbs.

[^2]: Note from the future: This is actually a horrible mistake, as ["embodiment"](https://en.wiktionary.org/wiki/embodiment#English) is indeed a word.
Whoops!
Likely a better example is "enchairment," which doesn't show up in Wiktionary despite "enchair(ed)" being in there.
It is important to remember, though, that the lack of presence of a lexeme in a lexicon does not entail it being ungrammatical, but simply that the word is unpopular.

[^3]: Note from the future: [Other linguists also use "selection"](https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/chapter/5-5-derivational-morphology/) for this phenomenon!
