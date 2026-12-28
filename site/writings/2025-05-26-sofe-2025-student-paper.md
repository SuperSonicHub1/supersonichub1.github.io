---
title: "SOFE '25 Student Paper Award Synopsis"
tags:
  - computer vision
  - data science
---

*This synopsis, which I wrote in a bid for an award at [SOFE 2025](https://www.psfc.mit.edu/sofe2025) is a nice summary of the research I've done with Andrew Seltzman as part of MIT PSFC's [Fusion (and Fission) Undergraduate Scholars](https://sites.mit.edu/ffusars/) program.*
*This synopsis was submitted alongside my poster for the conference, which can be found [here][poster].*
*You can find a link to our full manuscript, "Optimization of Focused Ion Beam Cross-Section Scanning-Electron-Micrograph Filtering Algorithms Through Linear Genetic Programming," in my CV.*

---

# Optimization of Precipitate Segmentation Through Linear Genetic Programming of Image Processing

K. A. Williams, A. H. Seltzman  
*Massachusetts Institute of Technology, Cambridge, MA, United States*

## Problem

The fusion reactor environment exposes additive manufactured (AM) parts to high temperatures and disruption loads, which can cause parts to anneal and warp, respectively.
Cu-Cr-Nb alloys are commonly used in AM of reactor parts thanks to their precipitate structures, giving them high tensile strength and mitigating annealing at high temperature, making them more resistant to warping.
Niobium is susceptible to neutron activation into long-lived isotopes, resulting in nuclear waste generation after prolonged exposure \[1\].
New reduced-activation alloys with high tensile strength and conductivity are needed.
The average precipitate radii and overall volume influence the tensile strength in copper alloys through the Orowan mechanism; finer distributions of precipitates result in higher tensile strength \[2\], \[3\].
Analysis of precipitate size distributions measured from electron micrograph (EM) cross-sections \[4\], \[5\] are challenging due to artifacts introduced during image acquisition \[6\].
These artifacts include blur, noise, and uneven illumination that arise from the electron microscopy process; varying background contrast by the grain orientation in the alloy; and streaks formed when utilizing focused ion beam milling of the cross-section.
More rigorous qualitative and quantitative models of degradation can be found in \[6\] and \[7\].
Our group currently processes material micrographs via computer-assisted hand annotation which, despite high accuracy, can take upwards of an hour to annotate a single image.

## Solution

The complex nature of micrograph denoising and deconvolution makes it challenging to devise a filter-segmentation algorithm for material cross-section micrographs that is both accurate and general.
These algorithms form an image processing *pipeline*, where several filters are sequentially applied to the image, prior to segmentation.
In this paper, we focus on machine learning to optimize image-processing for precipitate size analysis in prospective materials, allowing faster estimation of projected tensile strength and novel alloy development.
We introduce linear genetic programming (LGP) as an automated way of discovering effective pipelines. LGP allows us to define the solution space to the problem, with LGP tuning filtering of imaging artifacts.
LGP is a stochastic optimization process; it represents solutions as computer programs constructed from a set of predefined *building blocks*, implemented as a sequence of image processing algorithms.
The process of LGP is as follows \[8\]:

1. Randomly generate a *population*, or set of programs as the first generation.  
2. Rank the generation according to *fitness*, or how well each program emulates the human-based solution evaluated based on a given metric.  
3. The highest fitness programs create *children* programs, a process called *crossover,* where the blocks in the child programs are sourced from the *parent* programs.  
4. Randomly *mutate* attributes of those children, changing parameters of each filter block.  
5. Repeat (2-3) until a stopping criteria, such as fitness or generation number, has been met.

Traditionally, LGP is achieved by having a computer evolve programs written for a register-based virtual machine or imperative programming language.
To ensure simplicity of implementation and human-readability, our method represents our programs as one-dimensional graphs. Each instruction in our set has one input and one output, and can be tuned by a series of parameters.
This is in contrast to the literature \[9\], which features instructions of variable arity.
A program is then a sequence of these instructions: input data implicitly enters the first block, and its output is the input of the second.
Our system features a library of 14 blocks utilized for image filtering which wrap implementations of image processing routines from MATLAB’s Image Processing Toolbox.

## Methods

Our environment’s fitness function encompasses five objectives that are simultaneously minimized using Pareto optimization, which aims to identify solutions where an improvement in one objective requires a degradation in another metric.
A set of solutions which both feature this characteristic and optimally minimize the objective functions is called a *Pareto front* \[10\].
Four objectives related to segmentation of the precipitates from the image and one performance based objective were evaluated. For any individual micrograph in the training set, a solution is graded on:

1. *Area error*: difference in area between the LGP and the human segmentations  
2. *Precipitate count error*: difference in the number of LGP and human segmented precipitates  
3. *Precipitate size distribution*: distance the norm of the difference between the normalized histograms of  LGP segmented precipitates according to their size of the solution and the human segmentation  
4. *XOR error*: the percentage of pixels that are non-identical to the human segmentation  
5. A performance objective ranks computationally efficient solutions

For the training set, a collective mean-squared error is determined for each objective.  

We use a 75% training, 25% evaluation split with 21 total examples.
We investigate two independent variables: combinations of population sizes of 20, 40, and 60 solutions and maximum solution lengths of 4, 5, and 6 blocks were run three times each.
In our environment, we only optimize the filtering half of the filter-segmentation process; the segmentation procedure is unchanged between evaluations.
After running the optimization process, the generated solutions on the Pareto front were then evaluated with our fitness function against the micrographs in the evaluation set.

## Results

| [![][image1]][image1] | [![][image2]][image2] |
| :---- | :---- |
| *LGP based image segmentation of precipitates in a single powder particle cross section. Blocks featured:* `imadjust, adapthisteq, imlocalbrighten, imsharpen, medfilt2`*.* | *Comparison of optimal LGP solution (red) to human baseline (black) of precipitate diameter distributions vs the powder particle diameter. LGP and human results offset on x-axis for clarity.* |

Of the 27 trials, the optimal solutions minimized average XOR error across our evaluation set, with our best featuring a solution with an average error of 1.79%.
Inclusion of computational efficiency as a fitness metric yielded solutions that used as few blocks as possible.
For most trials, evaluating a single generation of 40-60 pipelines would take less than 30 minutes; many trials initially featured large generation durations that shrank and eventually plateaued as solutions were optimized.
For popular blocks with parameters, programs would converge onto small intervals within a few dozen generations.
When using the best performing pipeline to create a precipitate size distribution, its work is comparable to that of the human baseline.
The pipeline’s distributions generally have wider interquartile ranges and less outliers; its median is always less than that of the human.  

Our environment demonstrates convergent behaviour as pipeline length and population size is increased.
On smaller population and pipeline lengths, segmentations of precipitates overlapping with streaks merge together and become inaccurate in overlapping regions.
We find that this behaviour disappears at a pipeline length of 5 and population of 60\.
Larger population sizes have a clear effect on minimizing error.  

Our solutions feature some common failure modes that are not overcome during the optimization process.
The most notable are clumping close precipitates together in the segmentation, and missing small precipitates all together.
Streaking, while subdued as population size and pipeline length is increased, is still not fully resolved; our segmentation algorithm can still confuse streaks for precipitates, which can increase precipitate distribution noise. 
LGP optimization now provides a robust method for automated precipitate segmentation in electron micrographs that improves the speed of novel alloy development. 

## Works Cited

\[1\]	G. M. Wallace, E. B. Artalejo, M. P. Short, and K. B. Woller, “Ultra-Rapid, Physics-Based Development Pathway for Reactor-Relevant RF Antenna Materials,” *IEEE Trans. Plasma Sci.*, vol. 50, no. 11, pp. 4506–4509, Nov. 2022, doi: 10.1109/TPS.2022.3171497.  
\[2\]	A. H. Seltzman and S. J. Wukitch, “Fracture characteristics and heat treatment of laser powder bed fusion additively manufactured GRCop-84 copper,” *Mater. Sci. Eng. A*, vol. 827, p. 141690, Oct. 2021, doi: 10.1016/j.msea.2021.141690.  
\[3\]	T. Gladman, “Precipitation hardening in metals,” *Mater. Sci. Technol.*, vol. 15, no. 1, pp. 30–36, Jan. 1999, doi: 10.1179/026708399773002782.  
\[4\]	A. H. Seltzman and S. J. Wukitch, “Precipitate Size in GRCop-84 Gas Atomized Powder and Laser Powder Bed Fusion Additively Manufactured Material,” *Fusion Sci. Technol.*, vol. 77, no. 7–8, pp. 641–646, Nov. 2021, doi: 10.1080/15361055.2021.1913030.  
\[5\]	A. H. Seltzman and S. J. Wukitch, “Precipitate Size in GRCop-42 and GRCop-84 Cu-Cr-Nb Alloy Gas Atomized Powder and L-PBF Additive Manufactured Material,” *Fusion Sci. Technol.*, vol. 79, no. 5, pp. 503–516, Jul. 2023, doi: 10.1080/15361055.2022.2147765.  
\[6\]	J. Roels *et al.*, “Image Degradation in Microscopic Images: Avoidance, Artifacts, and Solutions,” in *Focus on Bio-Image Informatics*, W. H. De Vos, S. Munck, and J.-P. Timmermans, Eds., Cham: Springer International Publishing, 2016, pp. 41–67. doi: 10.1007/978-3-319-28549-8\_2.  
\[7\]	J. Roels *et al.*, “An overview of state-of-the-art image restoration in electron microscopy,” *J. Microsc.*, vol. 271, no. 3, pp. 239–254, Sep. 2018, doi: 10.1111/jmi.12716.  
\[8\]	Markus F. Brameier and Wolfgang Banzhaf, *Linear Genetic Programming*. in Genetic and Evolutionary Computation. Boston, MA: Springer US, 2007\. doi: 10.1007/978-0-387-31030-5.  
\[9\]	M. Oltean and C. Groşan, “A Comparison of Several Linear Genetic Programming Techniques,” *Complex Syst.*, vol. 14, no. 4, pp. 285–313, Dec. 2024, doi: 10.25088/ComplexSystems.14.4.285.  
\[10\]	M. T. M. Emmerich and A. H. Deutz, “A tutorial on multiobjective optimization: fundamentals and evolutionary methods,” *Nat. Comput.*, vol. 17, no. 3, pp. 585–609, 2018, doi: 10.1007/s11047-018-9685-y.

[image1]: /media/writings/2025-05-26-sofe-2025-student-paper/image1.png

[image2]: /media/writings/2025-05-26-sofe-2025-student-paper/image2.png

[poster]: /media/writings/2025-05-26-sofe-2025-student-paper/poster.pdf

