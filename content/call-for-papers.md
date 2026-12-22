---
title: "Call for Papers"
---

# Call for Papers

We will invite submissions for **2–4-page papers** taking technical, empirical, or positional approaches, within the following themes.

These themes are not mutually exclusive, and papers may touch on multiple themes. Overall, suitable submissions are ones that are motivated and informed by cognitive theory; techniques employed ideally involve both behavioral and mechanistic measurements, but behavioral-only approaches are acceptable.

### 1. Computations and Algorithms

This theme covers approaches that elucidate the computations and cognitive algorithms models use to perform complex tasks, and how they are implemented in circuits. This includes, in particular, fitting cognitive models to neural network behavior; rational analyses that explain why models behave as they do, given their training data, objectives, and limited resources (as in accounts of resource rationality); identifying the heuristics and shortcuts models rely on; and connecting cognitive operations (such as cognitive control, syntactic or mathematical operations, and reasoning steps) to model internals.

**Example topics in scope:**

- Fitting cognitive models to neural networks to explain their behavior [1–5].
- Rational analysis: explaining model behavior as an adaptation to training data, objectives, and resource constraints [2, 3, 6–10].
- Identifying heuristics and shortcuts that models rely on [11, 12].
- Using interpretability tools to understand cognitive computations and algorithms, such as:
  - Syntactic processing [13–16]
  - Cognitive control [17, 18]
  - Metacognition [19, 20]
  - Planning [21, 22]
  - Arithmetic [23–25]
  - Social cognition [1, 26–31]
  - Other complex tasks [32–35]

**Example topics potentially out of scope:**

- Design, validation, or demonstration of interpretability tools directed towards identifying or explaining narrow skills that are not instrumental towards performing complex tasks (e.g., work identifying neurons that activate for prominent monuments).
- Work not motivated towards explaining model cognition (e.g., work on identifying mechanisms to refuse unsafe queries by a model).

### 2. Representations

This theme covers approaches that elucidate the structure of models' acquired representations, whether through measures of behavior or internal activations. This includes questions about their geometric structure (linear, circular, or more complex), how circuits permit representation of propositional and relational structure, and evaluation of the invariance, compositionality, and context-specificity of those representations.

**Example topics in scope:**

- Representational structure and geometry of concepts, relations, and world models, and how they shape model behavior [36–43].
- How those representations support generalization, align with human representations, and compose [44–52].
- Representation of syntactic and propositional structure [53–56].
- Representation of value, emotion, confidence, and belief [57–63].
- How neural networks bind entities, properties, and relations in context, and represent abstract variables [26, 64–69].

**Example topics potentially out of scope:**

- Evaluations of wholesale model behaviors without breaking down those behaviors into more fundamental underlying representations or processes.
- Behavioral experiments with AI models that exclusively focus on understanding the human mind rather than understanding AI models.

### 3. Learning Dynamics

This theme addresses questions including:

- How do certain cognitive abilities emerge or develop across learning?
- What properties of the training data distribution or objective functions contribute to downstream behaviors?
- What role do inductive biases play in shaping a model's behavior and learning trajectory?

Relevant perspectives from cognitive science that could help shed light on these questions include developmental psychology, learning theory, and evolutionary biology.

**Example topics in scope:**

- Characterizing learning trajectories, over training and in context: how abilities and strategies emerge, compete, and change [2, 70–76].
- Evaluations of learning inspired by theories of human learning and development [77–80].
- Identifying models' inductive biases [e.g., 81–87].
- Understanding downstream effects of data distribution on behavior and generalization [e.g., 6, 88–90].

**Example topics potentially out of scope:**

- Developmental accounts that do not attempt to contextualize cognitive theories or tools for understanding how neural networks learn their capabilities (e.g., work on scaling laws or learning dynamics in the lazy regime).

## Submission

The submission will be open on [OpenReview](https://openreview.net/group?id=ICLR.cc/2027/Workshop/CogInterp) from Dec 28, 2026 until February 1, 2027 (midnight AoE). For all relevant dates, please see [Important Dates]({{< ref "/#dates" >}}). The formatting instructions are provided below.

Submissions will be double-blind reviewed. Dual submissions are acceptable, including submitting to other ICLR workshops.

Please note that it will be requested that at least one author of each submission participate in reviewing for the workshop. 



## Code of Ethics and Conduct

All participants of the workshop (including authors and reviewers) are required to adhere to the [ICLR Code of Ethics](https://iclr.cc/public/CodeOfEthics) and [ICLR Code of Conduct](https://iclr.cc/public/CodeOfConduct).

## AI Policy 

Authors must declare the nature of their AI use in their submission. We discourage submissions whose content is generated heavily by AI, and reserve the right to reject submissions that appear largely AI-generated. 



---

# Formatting Instructions

## Style & Author Instructions

Submissions should be formatted using the [ICLR 2027 LaTeX template and formatting instructions](https://github.com/ICLR/Master-Template/raw/master/iclr2027.zip). Papers must be submitted as a PDF file and there will be a strict upper limit of 4 pages for the main text, which should include all main results, figures, and tables. This page limit applies to both the initial and final camera-ready version. There is no page limit for the citations, and additional appendices for supplementary details are allowed, but reviewers are not expected to take the appendices into account.


## Camera-Ready Revisions 

Camera-ready revisions will be possible through OpenReview. While the workshop has no official proceedings (papers will be publicly available as _non-archival_ reports through OpenReview), we strongly encourage authors to submit a revised "camera-ready" version taking reviewers' comments and suggestions into account. We welcome dual submissions, i.e., papers submitted to other conferences. 

<!-- We suggest uploading a revised version prior to the workshop, and possibly another final version (incorporating additional feedback from the poster session and workshop) one week after the workshop.  -->





<div style="line-height: 14pt;">
<span style="font-size:10.0pt">

## References

1. Murthy, S. K., et al. (2025). [Cognitive models can reveal interpretable value trade-offs in language models](https://arxiv.org/abs/2506.20666). *arXiv*.

2. Wurgaft, D., et al. (2025). [In-context learning strategies emerge rationally](https://arxiv.org/abs/2506.17859). *NeurIPS*.

3. Bigelow, E., et al. (2025). [Belief dynamics reveal the dual nature of in-context learning and activation steering](https://arxiv.org/abs/2511.00617). *arXiv*.

4. Schubert, J. A., et al. (2024). [In-context learning agents are asymmetric belief updaters](https://arxiv.org/abs/2402.03969). *arXiv*.

5. Xiang, Y., et al. (2025). Language models assign responsibility based on actual rather than counterfactual contributions. *Proceedings of the Annual Meeting of the Cognitive Science Society*.

6. Chan, S., et al. (2022). [Data distributional properties drive emergent in-context learning in transformers](https://proceedings.neurips.cc/paper_files/paper/2022/file/77c6ccacfd9962e2307fc64680fc5ace-Paper-Conference.pdf). *NeurIPS, 35*, 18878–18891.

7. Griffiths, T. L., Zhu, J.-Q., Grant, E., & McCoy, R. T. (2024). [Bayes in the age of intelligent machines](https://arxiv.org/abs/2311.10206). *Current Directions in Psychological Science, 33*, 283–291.

8. Imel, N., & Zaslavsky, N. (2026). [Evolution and compression in LLMs: On the emergence of human-aligned categorization](https://arxiv.org/abs/2509.08093). *ICLR*.

9. Lampinen, A. K., et al. (2024). [Language models, like humans, show content effects on reasoning tasks](https://doi.org/10.1093/pnasnexus/pgae233). *PNAS Nexus, 3*, pgae233.

10. McCoy, R. T., et al. (2024). [Embers of autoregression show how large language models are shaped by the problem they are trained to solve](https://doi.org/10.1073/pnas.2322420121). *PNAS, 121*, e2322420121.

11. McCoy, R. T., Pavlick, E., & Linzen, T. (2019). [Right for the wrong reasons: Diagnosing syntactic heuristics in natural language inference](https://aclanthology.org/P19-1334). *ACL*, 3428–3448.

12. Geirhos, R., et al. (2018). ImageNet-trained CNNs are biased towards texture; increasing shape bias improves accuracy and robustness. *ICLR*.

13. Hanna, M., & Mueller, A. (2025). [Incremental sentence processing mechanisms in autoregressive transformer language models](https://aclanthology.org/2025.naacl-long.164/). *NAACL*, 3181–3203.

14. Boguraev, S., Potts, C., & Mahowald, K. (2025). [Causal interventions reveal shared structure across English filler-gap constructions](https://arxiv.org/abs/2505.16002). *arXiv*.

15. Kuribayashi, T., et al. (2025). [Large language models are human-like internally](https://arxiv.org/abs/2502.01615). *arXiv*.

16. Hu, J., Wilcox, E. G., Song, S., Mahowald, K., & Levy, R. P. (2026). [What can string probability tell us about grammaticality?](https://arxiv.org/abs/2510.16227) *TACL, 14*, 124–146.

17. Hu, J., Lepori, M. A., & Franke, M. (2025). [Signatures of human-like processing in Transformer forward passes](https://arxiv.org/abs/2504.14107). *arXiv*.

18. Hu, X., et al. (2026). [Conflict and congruency effects in large language models: In-weight and in-context competition in a verbal conflict task](https://arxiv.org/abs/2608.11510). *arXiv*.

19. Song, S., Hu, J., & Mahowald, K. (2025). [Language models fail to introspect about their knowledge of language](https://arxiv.org/abs/2503.07513). *arXiv*.

20. Binder, F. J., et al. (2024). [Looking inward: Language models can learn about themselves by introspection](https://arxiv.org/abs/2410.13787). *arXiv*.

21. Bush, T., et al. (2025). [Interpreting emergent planning in model-free reinforcement learning](https://arxiv.org/abs/2504.01871). *arXiv*.

22. Wu, W., Morris, J. X., & Levine, L. (2024). [Do language models plan ahead for future tokens?](https://arxiv.org/abs/2404.00859) *COLM*.

23. Lepori, M. A., Serre, T., & Pavlick, E. (2023). [Uncovering intermediate variables in transformers using circuit probing](https://arxiv.org/abs/2311.04354). *arXiv*.

24. Zhou, T., Fu, D., Sharan, V., & Jia, R. (2024). [Pre-trained large language models use Fourier features to compute addition](https://arxiv.org/abs/2406.03445). *arXiv*.

25. Feucht, S., et al. (2026). [Arithmetic in the wild: Llama uses base-10 addition to reason about cyclic concepts](https://arxiv.org/abs/2605.01148). *arXiv*.

26. Prakash, N., et al. (2026). [Language models use lookbacks to track beliefs](https://arxiv.org/abs/2505.14685). *ICLR*.

27. Gandhi, K., et al. (2023). Understanding social reasoning in language models with language models. *NeurIPS, 36*, 13518–13529.

28. Gandhi, K., et al. (2024). [Human-like affective cognition in foundation models](https://arxiv.org/abs/2409.11733). *arXiv*.

29. Tsvilodub, P., et al. (2026). [On emergent social world models: Evidence for functional integration of theory of mind and pragmatic reasoning in language models](https://arxiv.org/abs/2602.10298). *ACL*.

30. Ruis, L., et al. (2023). [The Goldilocks of pragmatic understanding: Fine-tuning strategy matters for implicature resolution by LLMs](https://arxiv.org/abs/2210.14986). *NeurIPS*.

31. Akata, E., et al. (2025). [Playing repeated games with large language models](https://arxiv.org/abs/2305.16867). *Nature Human Behaviour*.

32. Zhou, Z., Frank, R., & McCoy, R. T. (2025). [Is in-context learning a type of error-driven learning? Evidence from the inverse frequency effect in structural priming](https://aclanthology.org/2025.naacl-long.586/). *NAACL*, 11712–11725.

33. Lepori, M. A., et al. (2026). [An algorithmic account of few-shot concept induction in language models](https://arxiv.org/abs/2610.35533). *arXiv*.

34. Li, B. Z., Guo, Z. C., & Andreas, J. (2025). [(How) do language models track state?](https://arxiv.org/abs/2503.02854). *arXiv*.

35. Gandhi, K., et al. (2025). [Cognitive behaviors that enable self-improving reasoners, or, four habits of highly effective STaRs](https://arxiv.org/abs/2503.01307). *arXiv*.

36. Grand, G., Blank, I. A., Pereira, F., & Fedorenko, E. (2022). [Semantic projection recovers rich human knowledge of multiple object features from word embeddings](https://doi.org/10.1038/s41562-022-01316-8). *Nature Human Behaviour, 6*, 975–987.

37. Gurnee, W., et al. (2026). [When models manipulate manifolds: The geometry of a counting task](https://arxiv.org/abs/2601.04480). *arXiv*.

38. Karkada, D., et al. (2026). [Symmetry in language statistics shapes the geometry of model representations](https://arxiv.org/abs/2602.15029). *ICML*.

39. Fel, T., et al. (2026). [Into the rabbit hull: From task-relevant concepts in DINO to Minkowski geometry](https://arxiv.org/abs/2510.08638). *ICLR*.

40. Engels, J., et al. (2025). [Not all language model features are one-dimensionally linear](https://arxiv.org/abs/2405.14860). *ICLR*.

41. Yang, Z., Chan, Y. S., Yang, W., & Pavlick, E. (2026). [Representations in motion: Layer-wise rotation and trajectory divergence in LLMs](https://arxiv.org/abs/2610.25574). *arXiv*.

42. Merullo, J., Eickhoff, C., & Pavlick, E. (2024). [Language models implement simple Word2Vec-style vector arithmetic](https://aclanthology.org/2024.naacl-long.281). *NAACL*, 5030–5047.

43. Qin, A., Cohen, J. D., & Reddy, G. (2026). [Cognitive maps in large language models](https://arxiv.org/abs/2610.25596). *arXiv*.

44. Park, C. F., et al. (2025). [ICLR: In-context learning of representations](https://arxiv.org/abs/2501.00070). *ICLR*.

45. Lepori, M. A., Linzen, T., Yuan, A., & Filippova, K. (2026). [Language models struggle to use representations learned in-context](https://aclanthology.org/2026.acl-long.676/). *ACL*.

46. Yang, Z., et al. (2026). [Shared lexical task representations explain behavioral variability in LLMs](https://arxiv.org/abs/2604.22027). *ICML*.

47. Sucholutsky, I., et al. (2023). [Getting aligned on representational alignment](https://arxiv.org/abs/2310.13018). *arXiv*.

48. Marjieh, R., et al. (2023). [Large language models predict human sensory judgments across six modalities](https://arxiv.org/abs/2302.01308). *arXiv*.

49. Muttenthaler, L., et al. (2025). [Aligning machine and human visual representations across abstraction levels](https://doi.org/10.1038/s41586-025-09631-6). *Nature, 647*, 349–355.

50. McCoy, R. T., Linzen, T., Dunbar, E., & Smolensky, P. (2019). [RNNs implicitly implement tensor product representations](https://arxiv.org/abs/1812.08718). *ICLR*.

51. McCoy, M. B., Webb, T., & Leshinskaya, A. (2025). [Non-linear relational composition in large language models](https://escholarship.org/uc/item/76w4p0cd). *Proceedings of the Annual Meeting of the Cognitive Science Society*.

52. Khandelwal, A., & Pavlick, E. (2025). [How do language models compose functions?](https://arxiv.org/abs/2510.01685) *arXiv*.

53. Hewitt, J., & Manning, C. D. (2019). [A structural probe for finding syntax in word representations](https://aclanthology.org/N19-1419/). *NAACL*, 4129–4138.

54. Diego-Simón, P. J., et al. (2024). [A polar coordinate system represents syntax in large language models](https://arxiv.org/abs/2412.05571). *arXiv*.

55. Diego-Simón, P. J., et al. (2026). [Polar probe linearly decodes semantic structures from LLMs](https://arxiv.org/abs/2605.14125). *arXiv*.

56. Feng, J., Russell, S., & Steinhardt, J. (2024). [Monitoring latent world states in language models with propositional probes](https://arxiv.org/abs/2406.19501). *arXiv*.

57. Leshinskaya, A., & Chakroff, A. (2023). [Value as semantics: Representations of human moral and hedonic value in large language models](https://annaleshinskaya.com/files/Leshinskaya_Chakroff_NeurIPS_2023.pdf). *NeurIPS Workshop on AI Meets Moral Philosophy and Moral Psychology*.

58. Cho, S. H., Li, J., & Leshinskaya, A. (2026). [Value entanglement: Conflation between different kinds of good in (some) large language models](https://arxiv.org/abs/2602.19101). *arXiv*.

59. Hayes, W. M., Yax, N., & Palminteri, S. (2025). [Relative value encoding in large language models: A multi-task, multi-model investigation](https://doi.org/10.1162/opmi_a_00209). *Open Mind, 9*, 709–725.

60. Okawa, M., et al. (2026). [Emergence of hierarchical emotion organization in large language models](https://arxiv.org/abs/2507.10599). *ICML*.

61. Zur, A., Geiger, A., Lubana, E. S., & Bigelow, E. (2025). [Are language models aware of the road not taken? Token-level uncertainty and hidden state dynamics](https://arxiv.org/abs/2511.04527). *arXiv*.

62. Bigelow, E., et al. (2026). [Stories in space: In-context learning trajectories in conceptual belief space](https://arxiv.org/abs/2605.12412). *arXiv*.

63. Shai, A. S., et al. (2024). [Transformers represent belief state geometry in their residual stream](https://arxiv.org/abs/2405.15943). *arXiv*.

64. Feng, J., & Steinhardt, J. (2023). [How do language models bind entities in context?](https://arxiv.org/abs/2310.17191) *arXiv*.

65. Davies, X., et al. (2023). [Discovering variable binding circuitry with desiderata](https://arxiv.org/abs/2307.03637). *arXiv*.

66. Prakash, N., et al. (2024). [Fine-tuning enhances existing mechanisms: A case study on entity tracking](https://arxiv.org/abs/2402.14811). *ICLR*.

67. Gur-Arieh, Y., Geva, M., & Geiger, A. (2026). [Mixing mechanisms: How language models retrieve bound entities in-context](https://arxiv.org/abs/2510.06182). *ICLR*.

68. Cui, K., et al. (2026). [The dual mechanisms of spatial variable binding in vision-language models](https://arxiv.org/abs/2603.22278). *arXiv*.

69. Yang, Y., et al. (2025). [Emergent symbolic mechanisms support abstract reasoning in large language models](https://arxiv.org/abs/2502.20332). *ICML*.

70. Chen, A., et al. (2024). [Sudden drops in the loss: Syntax acquisition, phase transitions, and simplicity bias in MLMs](https://arxiv.org/abs/2309.07311). *ICLR*.

71. Zucchet, N., et al. (2025). [How do language models learn facts? Dynamics, curricula and hallucinations](https://arxiv.org/abs/2503.21676). *arXiv*.

72. Okawa, M., et al. (2023). Compositional abilities emerge multiplicatively: Exploring diffusion models on a synthetic task. *NeurIPS, 36*, 50173–50195.

73. Reddy, G. (2023). [The mechanistic basis of data dependence and abrupt learning in an in-context classification task](https://arxiv.org/abs/2312.03002). *arXiv*.

74. Singh, A. K., et al. (2023). [The transient nature of emergent in-context learning in transformers](https://arxiv.org/abs/2311.08360). *NeurIPS*.

75. Park, C. F., et al. (2024). [Competition dynamics shape algorithmic phases of in-context learning](https://arxiv.org/abs/2412.01003). *arXiv*.

76. Bigelow, E., et al. (2024). In-context learning dynamics with random binary sequences. *ICLR*.

77. Hu, J., & Frank, M. C. (2024). [Auxiliary task demands mask the capabilities of smaller language models](https://arxiv.org/abs/2404.02418). *COLM*.

78. Vong, W. K., Wang, W., Orhan, A. E., & Lake, B. M. (2024). [Grounded language acquisition through the eyes and ears of a single child](https://doi.org/10.1126/science.adi1374). *Science, 383*, 504–511.

79. Jian, J., & Manning, C. D. (2026). [Humans and transformer LMs: Abstraction drives language learning](https://aclanthology.org/2026.eacl-long.32/). *EACL*.

80. Misra, K., & Mahowald, K. (2024). [Language models learn rare phenomena from less rare phenomena: The case of the missing AANNs](https://aclanthology.org/2024.emnlp-main.53/). *EMNLP*, 913–929.

81. Liu, Z., Sanborn, S., Ganguli, S., & Tolias, A. (2026). [From Kepler to Newton: Inductive biases guide learned world models in transformers](https://arxiv.org/abs/2602.06923). *arXiv*.

82. Kallini, J., et al. (2024). [Mission: Impossible language models](https://arxiv.org/abs/2401.06416). *ACL*.

83. Ravfogel, S., Goldberg, Y., & Linzen, T. (2019). [Studying the inductive biases of RNNs with synthetic variations of natural languages](https://aclanthology.org/N19-1356). *NAACL*, 3532–3542.

84. Ahuja, K., et al. (2024). [Learning syntax without planting trees: Understanding hierarchical generalization in transformers](https://arxiv.org/abs/2404.16367). *TACL*.

85. Mueller, A., & Linzen, T. (2023). [How to plant trees in language models: Data and architectural effects on the emergence of syntactic inductive biases](https://arxiv.org/abs/2305.19905). *ACL*.

86. Papadimitriou, I., & Jurafsky, D. (2020). [Learning music helps you read: Using transfer to study linguistic structure in language models](https://arxiv.org/abs/2004.14601). *EMNLP*.

87. Fel, T., et al. (2024). Understanding visual feature reliance through the lens of complexity. *NeurIPS, 37*, 69888–69924.

88. Li, M. Z., & Webb, T. (2026). [What drives the emergence of symbolic mechanisms in large language models?](https://arxiv.org/abs/2611.13270) *arXiv*.

89. Qin, T., Saphra, N., & Alvarez-Melis, D. (2025). [Sometimes I am a tree: Data drives unstable hierarchical generalization](https://arxiv.org/abs/2412.04619). *EMNLP*.

90. Ruis, L., et al. (2025). [Procedural knowledge in pretraining drives reasoning in large language models](https://arxiv.org/abs/2411.12580). *ICLR*.
</span>
</div>
