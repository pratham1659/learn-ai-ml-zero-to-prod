# Seeing Theory — Math for AI/ML Curriculum Blueprint

Source: [Seeing Theory — Brown University](https://seeing-theory.brown.edu/)  
Target Track: **Track 6 — Math for AI/ML** (`course_repo/src/data/courses/math_aiml/`)  
Approach: **Topic-by-topic** visual-first blog pages + interactive simulators (no chapter-number prefixes in UI titles; technical/engineering examples only).

---

## Complete 6-Topic × 3-Section Map (18 Lessons)

### 1. Basic Probability *(Live — 5 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Axioms & Sample Space** | Kolmogorov axioms (`P(E)≥0`, `P(Ω)=1`, additivity), complement `1−P(E)` | Axioms & consequence table | Event definitions & random variables |
| **Chance Events** | Probability in `[0, 1]`; fair/unfair coins; Law of Large Numbers | Biased coin/request simulator (`+1 / +10 / +100`) + live convergence line | Token sampling probabilities & canary error rates |
| **Expectation & Linearity** | `E[X] = Σ x · P(x)`, `E[aX+b] = aE[X]+b`, `E[X+Y] = E[X]+E[Y]` | Weighted 6-outcome bars + roll simulator showing sample mean → `E[X]` | Expected reward, expected loss, mean latency |
| **Variance & Std Dev** | `Var(X) = E[(X−μ)²] = E[X²]−(E[X])²`, `Var(aX+b)=a²Var(X)`, fair die `≈2.92` | Interactive spread adjuster showing `Var(X)` & `σ` | Gradient stability, normalization, uncertainty |
| **Chebyshev & Weak LLN** | Markov `P(X≥a)≤E[X]/a`, Chebyshev `P(|X−μ|≥kσ)≤1/k²`, `Var(X̄ₙ)=σ²/n` | Distribution-free tail bound table | Why sample averages stabilize reliably |

### 2. Compound Probability *(Live — 4 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Set Theory & De Morgan’s** | Sample space, `A ∪ B`, `A ∩ B`, `Aᶜ`, `A \\ B`, De Morgan’s Laws | Interactive Venn diagram toggling shaded regions & live `P` | Eval metric sets (TP/FP/FN), vocabulary overlap |
| **Counting** | `nʳ`, `P(n,r)`, `C(n,r)`, `n!` (order × replacement) | 2-step order/replacement decision flow | Combinatorial search, hyperparameter grids |
| **Add & Multiply Rules** | Inclusion-exclusion, independent vs mutually exclusive trap | General vs restricted rule matrix | Joint error bounds & model ensembles |
| **Conditional Probability** | `P(A | B) = P(A ∩ B) / P(B)` — shrinking the sample space | Shrinking sample-space alert/outage base-rate simulator | Next-token conditioning `P(wₜ | w<ₜ)` |

### 3. Probability Distributions *(Live — 4 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Random Variables** | Map sample-space outcomes to real numbers `X : Ω → ℝ` | Outcome-to-number mapper visual | Numerical encodings, logits, labels |
| **Discrete & Continuous** | PMF vs PDF (area under curve; exact point `P(X = x) = 0` for continuous) & CDF | Toggle Binomial/Poisson vs Normal/Exponential sliders | Softmax (discrete) vs Gaussian noise / embeddings |
| **Central Limit Theorem** | Sample means of i.i.d. draws approach `N(μ, σ²/n)` as `n` grows | Skewed distribution resampler histogram growing bell-shaped | Confidence intervals, mini-batch gradient averages |

### 4. Frequentist Inference *(Live — 3 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Point Estimation** | Estimators, unbiasedness, consistency (e.g. Monte Carlo `π̂ = 4m/n`) | Live dart-drop square+circle estimator | Parameter fitting, MLE basics |
| **Confidence Intervals** | Interval range tied to confidence level `1 − α` covering true `μ` over repeated samples | Repeated sample CI bars showing hits vs misses | Model benchmark error bars |
| **The Bootstrap** | Resample *with replacement* from observed data to estimate variability numerically | Resample clicker building empirical histogram | Non-parametric eval metric confidence bands |

### 5. Bayesian Inference *(Live — 3 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Bayes' Theorem** | `P(H | E) = P(E | H) · P(H) / P(E)` | Base-rate / alert precision calculator | Spam/anomaly detection, false-positive intuition |
| **Likelihood** | `L(θ | data) = P(data | θ)` as a function of parameters | Slide parameter `θ` to maximize likelihood curve | Maximum Likelihood Estimation (MLE) & cross-entropy |
| **Prior to Posterior** | Sequential belief updating (`Posterior ∝ Likelihood × Prior`) | Beta-Binomial live prior → data → posterior curve | Online A/B conversion updates, Bayesian optimization |

### 6. Regression Analysis *(Live — 3 pages)*
| Subtopic | Core Concept & Formula | Interactive Visual Idea | AI/ML Connection |
| --- | --- | --- | --- |
| **Ordinary Least Squares** | Minimize sum of squared residuals `Σ(yᵢ − ŷᵢ)²`; Anscombe’s Quartet caveat | Draggable line / points showing live residual squares | Linear regression & MSE loss foundation |
| **Correlation** | Linear strength & direction `ρ ∈ [−1, 1]` (not causation!) | Correlation scatter slider showing `r = −0.9 → +0.9` | Feature selection & collinearity checks |
| **Analysis of Variance (ANOVA)** | Partition total variance `SST = SSR + SSE` and `R² = 1 − SSE/SST` | Variance decomposition bars (explained vs residual) | Model fit diagnostics & feature significance |

---

## Rollout Order (Topic by Topic)
1. **Topic 1 (Live):** `Basic Probability` (`Axioms`, `Chance Events`, `Expectation`, `Variance`, `Chebyshev & Weak LLN`)
2. **Topic 2 (Live):** `Compound Probability` (`Set Theory & De Morgan’s`, `Counting`, `Add & Multiply Rules`, `Conditional Probability`)
3. **Topic 3 (Live):** `Probability Distributions` (`Random Variables`, `Discrete (PMF)`, `Continuous (PDF)`, `Central Limit Theorem`) + `DiscreteDist` & `CltSimulator` widgets
4. **Topic 4 (Live):** `Frequentist Inference` (`Point Estimation`, `Confidence Intervals`, `The Bootstrap`) + `MonteCarloPi` & `ConfidenceIntervals` widgets
5. **Topic 5 (Live):** `Bayesian Inference` (`Bayes' Theorem`, `Likelihood Function`, `Prior to Posterior`) + `ConditionalProb`, `LikelihoodCurve` & `BayesUpdater` widgets
6. **Topic 6 (Live):** `Regression Analysis` (`Ordinary Least Squares`, `Correlation`, `ANOVA & R²`) + `OlsRegression` & `CorrelationAnova` widgets
