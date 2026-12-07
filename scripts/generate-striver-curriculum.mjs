import fs from "node:fs";
import path from "node:path";

const TUF_SHEET_URL =
  "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2";

function lc(slug) {
  return `https://leetcode.com/problems/${slug}/`;
}

function tufSearch(title) {
  return `https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2#${encodeURIComponent(
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  )}`;
}

// Helper to create problem tuples cleanly:
// [subStep, title, difficulty, slugOrNull, leetcodeIdOrNull, whyImportant, patternCue, pythonTip]
const p = (
  subStep,
  title,
  difficulty,
  slug,
  leetcodeId,
  whyImportant,
  patternCue,
  pythonTip
) => ({
  subStep,
  title,
  difficulty,
  slug,
  leetcodeId,
  url: slug ? lc(slug) : TUF_SHEET_URL,
  tufUrl: tufSearch(title),
  platform: slug ? "LeetCode" : "takeUforward",
  whyImportant,
  patternCue,
  pythonTip,
});

const STEPS = [
  {
    id: 1,
    name: "Learn the Basics",
    phase: "Phase 1: Foundations",
    shortName: "Basics & Python",
    description:
      "Python syntax, loops, pattern printing, collections, basic math, recursion, and hashing foundations.",
    beginnerSummary:
      "Before solving interview problems, you build muscle memory in Python: reading input, loops, functions, lists, dictionaries, basic number theory (GCD, primes, divisors), recursion call stacks, and frequency counting.",
    realWorldAnalogy:
      "Learning the alphabet, grammar, and arithmetic before writing essays.",
    pythonToolkit: [
      "input().split() & sys.stdin.readline",
      "list, tuple, set, dict",
      "collections.Counter & defaultdict",
      "math.gcd, math.isqrt",
      "List comprehensions & slicing",
    ],
    pythonStarterCode: `from collections import Counter\n\n# Frequency map in 1 line\nfreq = Counter([1, 2, 2, 3])\n# O(sqrt(n)) divisor check\nfor i in range(1, int(n**0.5) + 1):\n    if n % i == 0:\n        print(i, n // i)`,
    problems: [
      p("1.1 Things to Know in Python", "User Input / Output", "Easy", null, null, "Master standard input reading and fast output formatting in Python.", "Use sys.stdin.read().split() for competitive speed or input() for simple scripts.", "Use map(int, input().split()) to parse space-separated integers cleanly."),
      p("1.1 Things to Know in Python", "Data Types & Variables", "Easy", null, null, "Understand int, float, str, bool, and dynamic typing in Python.", "Python ints have arbitrary precision (no overflow!), unlike C++/Java.", "Use type(), int(), float(), str(); avoid float equality checks—use abs(a - b) < 1e-9."),
      p("1.1 Things to Know in Python", "If-Else Statements", "Easy", null, null, "Build clean conditional branching without redundant nested checks.", "Order mutually exclusive conditions from most specific to general.", "Use Python's chained comparisons: if 0 <= x < n: instead of x >= 0 and x < n."),
      p("1.1 Things to Know in Python", "Match-Case (Switch) Statement", "Easy", null, null, "Handle multi-branch dispatch cleanly in Python 3.10+.", "Use a dictionary mapping or match-case for O(1) dispatch.", "A dict of lambdas/values is often even cleaner than match-case in Python."),
      p("1.1 Things to Know in Python", "Arrays & Strings Basics", "Easy", null, null, "Understand indexing, slicing, and mutability differences (list vs str).", "Lists are mutable O(1) amortized append; strings are immutable.", "Join strings with ''.join(chars) instead of += inside loops to stay O(n)."),
      p("1.1 Things to Know in Python", "For Loops", "Easy", null, null, "Iterate over ranges, sequences, and indices without off-by-one bugs.", "range(start, stop, step) excludes stop.", "Prefer for idx, val in enumerate(arr): over range(len(arr)) whenever possible."),
      p("1.1 Things to Know in Python", "While Loops", "Easy", null, null, "Control condition-driven iteration when step count isn't fixed.", "Ensure the loop variable always moves toward the termination condition.", "Great for two-pointer, binary search, and digit-extraction loops."),
      p("1.1 Things to Know in Python", "Functions (Pass by Object Reference)", "Easy", null, null, "Avoid subtle bugs when mutating lists vs reassigning integers inside functions.", "Python passes object references: mutating a list affects caller, reassigning does not.", "Never use mutable default args like def f(arr=[]): — use arr=None instead."),
      p("1.1 Things to Know in Python", "Time & Space Complexity Analysis", "Easy", null, null, "Estimate whether a solution will pass 10^5–10^8 constraint limits before coding.", "10^8 ops ≈ 1 sec in C++, ~10^6–10^7 in Python; aim for O(n log n) when n = 10^5.", "Know Python ops: list.append O(1), list.pop(0) O(n), dict/set lookup O(1) avg."),
      p("1.2 Build-up Logical Thinking", "22 Star & Number Patterns", "Easy", null, null, "Strengthen nested-loop control and index math (rows, spaces, symmetry).", "For each row i, derive formulas for spaces, stars, and symmetry around n.", "Use string multiplication in Python: print(' ' * spaces + '*' * stars)."),
      p("1.3 Python Collections (STL Eq.)", "Lists, Tuples, Sets & Dicts", "Easy", null, null, "Choose the right built-in container for O(1) lookups vs ordered sequences.", "Use set/dict for membership & counting; use list when order/indexing matters.", "In Python 3.7+, dict preserves insertion order automatically."),
      p("1.3 Python Collections (STL Eq.)", "collections (Counter, deque, defaultdict) & heapq", "Easy", null, null, "Learn Python's essential DSA standard library modules.", "deque gives O(1) popleft(); heapq provides a min-heap; Counter counts frequencies.", "from collections import deque, Counter, defaultdict; import heapq."),
      p("1.4 Know Basic Maths", "Count Digits in a Number", "Easy", null, null, "Extract digits using modulo/division or log10.", "Loop n //= 10 until n == 0, or int(math.log10(n)) + 1 for n > 0.", "In Python, len(str(abs(n))) also works in O(d), while // 10 uses O(1) space."),
      p("1.4 Know Basic Maths", "Reverse a Number", "Easy", "reverse-integer", 7, "Practice digit reversal and signed 32-bit overflow checks on LeetCode.", "Pop last digit (n % 10), push onto rev = rev * 10 + digit.", "Python ints don't overflow, so explicitly check -2**31 <= rev <= 2**31 - 1."),
      p("1.4 Know Basic Maths", "Check Palindrome Number", "Easy", "palindrome-number", 9, "Determine if a number reads the same forwards and backwards.", "Reverse half or full number without converting to string for O(1) space.", "Negative numbers are never palindromes; quick return if x < 0."),
      p("1.4 Know Basic Maths", "GCD / HCF of Two Numbers", "Easy", null, null, "Learn Euclidean algorithm—a building block for fraction/math problems.", "gcd(a, b) = gcd(b, a % b) in O(log(min(a, b))).", "Python built-in: math.gcd(a, b) and math.lcm(a, b)."),
      p("1.4 Know Basic Maths", "Armstrong Numbers", "Easy", null, null, "Combine digit counting and power accumulation cleanly.", "Sum each digit raised to the count of digits and compare with original.", "Use pow(d, k) or d ** k after counting digits."),
      p("1.4 Know Basic Maths", "Print All Divisors of a Number", "Easy", null, null, "Reduce O(n) brute-force factor search to O(sqrt(n)).", "Divisors come in pairs (i, n // i) up to sqrt(n); watch out for i == n // i.", "Use math.isqrt(n) in Python 3.8+ for exact integer square root."),
      p("1.4 Know Basic Maths", "Check for Prime", "Easy", null, null, "Optimize primality testing using the sqrt(n) divisor bound.", "If no divisor exists in [2, isqrt(n)], the number is prime (edge case: n <= 1).", "Loop up to math.isqrt(n) + 1; check 2 and 3 early if optimizing."),
      p("1.5 Learn Basic Recursion", "Understand Recursion by Printing Something N Times", "Easy", null, null, "Visualize base case, recursive call, and call stack unwinding.", "Always define the base case first so recursion terminates.", "Python default recursion limit is 1000; use sys.setrecursionlimit(10**6) if needed."),
      p("1.5 Learn Basic Recursion", "Print Name N Times using Recursion", "Easy", null, null, "Pass changing state (counter i, n) across recursive frames.", "Base case: if i > n: return; then print and recurse(i + 1, n).", "Practice tracing the call stack on paper for n = 3."),
      p("1.5 Learn Basic Recursion", "Print 1 to N using Recursion", "Easy", null, null, "Understand pre-order vs post-order work (backtracking print).", "Print before recursing for 1..N.", "Keep helper function clean inside solution method."),
      p("1.5 Learn Basic Recursion", "Print N to 1 using Recursion", "Easy", null, null, "Contrast top-down decrementing vs backtracking from base case.", "Recurse first or decrement parameter n - 1.", "Compare printing before vs after the recursive call to see stack order."),
      p("1.5 Learn Basic Recursion", "Sum of First N Numbers", "Easy", null, null, "Learn parameterized vs functional recursion return values.", "Functional: return n + f(n - 1) with base n == 0 -> 0.", "Note: closed form is n * (n + 1) // 2, here we practice recursion."),
      p("1.5 Learn Basic Recursion", "Factorial of N Numbers", "Easy", null, null, "Classic multiplicative recursion pattern.", "Base case n <= 1 returns 1; otherwise n * fact(n - 1).", "Use // or * carefully; Python handles huge factorials natively."),
      p("1.5 Learn Basic Recursion", "Reverse an Array using Recursion", "Easy", null, null, "Learn two-pointer recursion swapping elements in-place.", "Swap arr[l] and arr[r], then recurse(l + 1, r - 1) while l < r.", "Python tuple swap: arr[l], arr[r] = arr[r], arr[l]."),
      p("1.5 Learn Basic Recursion", "Check if a String is Palindrome", "Easy", "valid-palindrome", 125, "Apply two-pointer comparison recursively and iteratively on alphanumeric chars.", "Skip non-alphanumeric chars with l/r pointers, compare lowercased chars.", "Use ch.isalnum() and ch.lower() in Python."),
      p("1.5 Learn Basic Recursion", "Fibonacci Number", "Easy", "fibonacci-number", 509, "First look at multiple recursive calls (2^n tree) vs O(n) DP.", "fib(n) = fib(n - 1) + fib(n - 2); iterate with a, b = b, a + b for O(1) space.", "Python makes iterative swap super clean: a, b = b, a + b."),
      p("1.6 Learn Basic Hashing", "Hashing Theory (Arrays, Maps, Collisions)", "Easy", null, null, "Understand how hash tables achieve O(1) average lookup and when collisions happen.", "Precompute frequencies in a dict or fixed-size array before answering queries.", "Python dict/set are hash tables; keys must be hashable (int, str, tuple)."),
      p("1.6 Learn Basic Hashing", "Counting Frequencies of Array Elements", "Easy", null, null, "Turn O(n^2) repeated scans into O(n) frequency counting.", "Single pass: freq[x] = freq.get(x, 0) + 1.", "collections.Counter(arr) builds the full frequency dict in one call."),
      p("1.6 Learn Basic Hashing", "Find Highest and Lowest Frequency Element", "Easy", "frequency-of-the-most-frequent-element", 1838, "Practice frequency aggregation and sliding-window frequency maximization.", "Count frequencies with Counter; for #1838 sort + sliding window.", "Use max(freq.items(), key=lambda x: x[1]) to grab most frequent entry."),
    ],
  },
  {
    id: 2,
    name: "Learn Important Sorting Techniques",
    phase: "Phase 1: Foundations",
    shortName: "Sorting Algorithms",
    description:
      "Quadratic sorts (Selection, Bubble, Insertion) and divide-and-conquer sorts (Merge Sort, Quick Sort).",
    beginnerSummary:
      "Sorting puts data in order so algorithms like Binary Search and Two Pointers become possible. You will implement O(n^2) sorts to understand invariants, then Merge Sort and Quick Sort for O(n log n) divide-and-conquer.",
    realWorldAnalogy:
      "Arranging a shuffled deck of cards by picking the smallest card, bubbling neighbors, or splitting the deck in half and merging sorted halves.",
    pythonToolkit: [
      "arr.sort() / sorted(arr) (Timsort)",
      "key=lambda x: ... custom comparators",
      "Divide & conquer slicing/indices",
      "In-place tuple swap a, b = b, a",
    ],
    pythonStarterCode: `# Custom sorting in Python\narr.sort(key=lambda x: (x[0], -x[1]))\n\n# Merge Sort skeleton\ndef merge_sort(arr, l, r):\n    if l >= r: return\n    mid = (l + r) // 2\n    merge_sort(arr, l, mid)\n    merge_sort(arr, mid + 1, r)\n    merge(arr, l, mid, r)`,
    problems: [
      p("2.1 Sorting-I", "Selection Sort", "Easy", null, null, "Understand selecting the minimum element per pass in O(n^2) time, O(1) space.", "At index i, find min_idx in [i..n-1] and swap arr[i] with arr[min_idx].", "Use min_idx = i and swap once per outer loop iteration."),
      p("2.1 Sorting-I", "Bubble Sort", "Easy", null, null, "Push the largest unsorted element to the end via adjacent swaps.", "If a full pass makes zero swaps, break early for O(n) best-case.", "Track swapped = False in each pass."),
      p("2.1 Sorting-I", "Insertion Sort", "Easy", null, null, "Builds sorted prefix one element at a time; fast on nearly-sorted arrays.", "Shift larger elements right until arr[j] finds its sorted position.", "Python's built-in Timsort uses insertion sort for small subarrays!"),
      p("2.2 Sorting-II", "Merge Sort", "Medium", null, null, "Crucial divide-and-conquer O(n log n) stable sort; basis for Count Inversions.", "Split at mid, sort halves recursively, merge using two pointers.", "Pass indices (l, r) instead of list slices to avoid extra O(n log n) slice copies."),
      p("2.2 Sorting-II", "Recursive Bubble Sort", "Easy", null, null, "Practice converting iterative sorting loops into tail-like recursion.", "Do one adjacent-swap pass for size n, then recurse on size n - 1.", "Early exit if no swap occurred during the pass."),
      p("2.2 Sorting-II", "Recursive Insertion Sort", "Easy", null, null, "Reinforce inductive thinking: sort n-1 elements, then insert the nth.", "Insert arr[i] into sorted prefix [0..i-1], then recurse on i + 1.", "Watch Python recursion depth if testing arrays > 1000 elements."),
      p("2.2 Sorting-II", "Quick Sort", "Medium", null, null, "Master in-place partitioning (Hoare/Lomuto) with O(n log n) average time.", "Pick pivot, partition elements <= pivot on left and > pivot on right, recurse.", "Choose random or middle pivot in Python to avoid O(n^2) on already-sorted input."),
    ],
  },
  {
    id: 3,
    name: "Solve Problems on Arrays",
    phase: "Phase 1: Foundations",
    shortName: "Arrays (E -> H)",
    description:
      "40 must-solve array problems progressing from traversal and two pointers to Kadane's, matrices, and Count Inversions.",
    beginnerSummary:
      "Arrays are the #1 most tested topic in coding interviews. This step systematically builds from finding max elements and rotating arrays to prefix sums, Dutch National Flag, Kadane's algorithm, 2D matrices, and 3Sum/4Sum.",
    realWorldAnalogy:
      "A numbered row of lockers where you can jump directly to locker #k in constant time.",
    pythonToolkit: [
      "Two pointers (l, r)",
      "Prefix sum dict {sum: index/count}",
      "float('-inf') / float('inf')",
      "zip(*matrix) for transpose",
    ],
    pythonStarterCode: `# Prefix sum + hashmap pattern (Subarray Sum = K)\nprefix, count = 0, 0\nseen = {0: 1}\nfor num in nums:\n    prefix += num\n    count += seen.get(prefix - k, 0)\n    seen[prefix] = seen.get(prefix, 0) + 1`,
    problems: [
      p("3.1 Easy", "Largest Element in an Array", "Easy", null, null, "Baseline single-pass maximum tracking in O(n) without sorting.", "Initialize ans = arr[0] and update when x > ans.", "Built-in max(arr) works, but write the loop once to practice."),
      p("3.1 Easy", "Second Largest Element without Sorting", "Easy", null, null, "Track two state variables in one pass handling duplicates.", "Maintain largest and second_largest; update both carefully when x > largest.", "Initialize second = float('-inf') and guard against all-equal arrays."),
      p("3.1 Easy", "Check if Array is Sorted and Rotated", "Easy", "check-if-array-is-sorted-and-rotated", 1752, "Check cyclic order breaks with modular wrap-around.", "Count indices where nums[i] > nums[(i + 1) % n]; must be <= 1.", "Use modulo (i + 1) % n for clean circular comparison."),
      p("3.1 Easy", "Remove Duplicates from Sorted Array", "Easy", "remove-duplicates-from-sorted-array", 26, "Classic in-place slow/fast two-pointer compaction.", "Write pointer i advances only when nums[j] != nums[i].", "Return i + 1; don't allocate a new list."),
      p("3.1 Easy", "Left Rotate Array by One Place", "Easy", null, null, "Warm-up for in-place shifting without extra memory.", "Save arr[0], shift arr[1:] left by 1, place saved element at end.", "In Python slicing: arr[:] = arr[1:] + arr[:1] (though loop teaches O(1) space)."),
      p("3.1 Easy", "Rotate Array by K Places", "Easy", "rotate-array", 189, "Master the 3-reversal trick for O(n) time and O(1) extra space.", "Normalize k %= n; reverse full array, reverse [:k], reverse [k:].", "Write a small helper rev(l, r) using tuple swaps."),
      p("3.1 Easy", "Move Zeroes to End", "Easy", "move-zeroes", 283, "Maintain relative order of non-zero elements in-place.", "Two pointers: swap non-zero at r with slow pointer l, then increment l.", "Single-pass swap preserves order cleanly in O(n)."),
      p("3.1 Easy", "Linear Search", "Easy", null, null, "Verify basic sequential scan and early return.", "Return first index where arr[i] == target, else -1.", "Python's arr.index(x) raises ValueError if missing—write the loop or check x in arr."),
      p("3.1 Easy", "Union of Two Sorted Arrays", "Easy", null, null, "Practice merge-style two-pointer traversal while skipping duplicates.", "Advance smaller pointer; only append if result is empty or result[-1] != val.", "Avoid set() here so you practice the O(n+m) sorted merge pattern."),
      p("3.1 Easy", "Missing Number", "Easy", "missing-number", 268, "Compare Gauss sum vs XOR cancellation tricks.", "XOR all indices 0..n with all nums; duplicates cancel out.", "sum_expected = n * (n + 1) // 2; return sum_expected - sum(nums)."),
      p("3.1 Easy", "Max Consecutive Ones", "Easy", "max-consecutive-ones", 485, "Track running streak and reset on zero.", "Increment cur on 1, reset cur = 0 on 0, update best = max(best, cur).", "Clean 5-line single pass."),
      p("3.1 Easy", "Single Number", "Easy", "single-number", 136, "Use XOR properties (a ^ a = 0, a ^ 0 = a) for O(1) space.", "XOR every element together to isolate the lone number.", "functools.reduce(operator.xor, nums) or simple loop."),
      p("3.1 Easy", "Longest Subarray with Sum K (Positives)", "Easy", null, null, "First exposure to variable-size sliding window when elements >= 0.", "Expand right; while window_sum > k shrink left; update max length on == k.", "Because values are positive, shrinking left monotonically decreases sum."),
      p("3.1 Easy", "Longest Subarray with Sum K (Positives + Negatives)", "Medium", null, null, "Learn why sliding window fails with negatives and Prefix Sum + HashMap wins.", "Store earliest index for each prefix sum; check if (prefix - k) was seen.", "Initialize seen = {0: -1} and never overwrite an existing prefix key."),
      p("3.2 Medium", "Two Sum", "Easy", "two-sum", 1, "The single most famous interview problem: O(n) complement hashing.", "For each x, check if (target - x) is in seen dict; else store seen[x] = i.", "Use enumerate(nums) for clean index-value iteration."),
      p("3.2 Medium", "Sort Colors (0s, 1s, and 2s)", "Medium", "sort-colors", 75, "Master Dutch National Flag 3-pointer partitioning in one pass.", "Maintain low, mid, high: 0 -> swap(low, mid), 1 -> mid++, 2 -> swap(mid, high).", "Do not increment mid after swapping with high—the swapped value is unchecked!"),
      p("3.2 Medium", "Majority Element (> N/2 times)", "Easy", "majority-element", 169, "Learn Boyer-Moore Majority Voting Algorithm in O(1) space.", "Keep candidate and count; reset candidate when count == 0.", "Verify if problem guarantees a majority exists before skipping second pass."),
      p("3.2 Medium", "Maximum Subarray (Kadane's Algorithm)", "Medium", "maximum-subarray", 53, "Essential DP/greedy algorithm for contiguous subarray maximum.", "Track cur = max(x, cur + x) and best = max(best, cur).", "Handles all-negative arrays cleanly if initialized to nums[0], not 0."),
      p("3.2 Medium", "Print Subarray with Maximum Subarray Sum", "Medium", null, null, "Extend Kadane's algorithm to recover start and end indices.", "Reset temp_start whenever running sum starts fresh from index i.", "Keep ans_start, ans_end updated alongside best_sum."),
      p("3.2 Medium", "Best Time to Buy and Sell Stock", "Easy", "best-time-to-buy-and-sell-stock", 121, "Track running minimum price to maximize single-transaction profit.", "Update min_price = min(min_price, p) and best = max(best, p - min_price).", "Single pass O(n) time, O(1) space."),
      p("3.2 Medium", "Rearrange Array Elements by Sign", "Medium", "rearrange-array-elements-by-sign", 2149, "Alternate positive and negative values preserving relative order.", "Place positives at pos_idx (0, 2, 4...) and negatives at neg_idx (1, 3, 5...).", "Preallocate ans = [0] * len(nums) for clean O(n) placement."),
      p("3.2 Medium", "Next Permutation", "Medium", "next-permutation", 31, "Classic in-place lexicographical permutation step used across recursion/arrays.", "Find rightmost dip nums[i] < nums[i+1], swap with smallest larger on right, reverse suffix.", "If no dip exists, reverse the entire array."),
      p("3.2 Medium", "Leaders in an Array", "Easy", null, null, "Scan right-to-left keeping a running suffix maximum.", "An element is a leader if it is >= max_from_right seen so far.", "Collect from right to left, then reverse the result at the end."),
      p("3.2 Medium", "Longest Consecutive Sequence", "Medium", "longest-consecutive-sequence", 128, "Achieve O(n) sequence length without sorting using a HashSet.", "Only start counting upward from x when (x - 1) is NOT in the set.", "Convert nums to num_set = set(nums) first to avoid duplicate work."),
      p("3.2 Medium", "Set Matrix Zeroes", "Medium", "set-matrix-zeroes", 73, "Optimize O(m*n) marker space down to O(1) using first row & column.", "Use row 0 and col 0 as markers plus one extra flag col0 for column 0.", "Fill inner cells first, then row 0, then col 0 so markers aren't overwritten early."),
      p("3.2 Medium", "Rotate Image (90 Degrees Clockwise)", "Medium", "rotate-image", 48, "Learn the clean matrix rotation trick: Transpose + Reverse each row.", "Swap matrix[i][j] with matrix[j][i] for j > i, then reverse every row.", "In Python, row.reverse() mutates each row in-place."),
      p("3.2 Medium", "Spiral Matrix", "Medium", "spiral-matrix", 54, "Master 4-boundary traversal (top, bottom, left, right) without off-by-one errors.", "Peel top row, right col, bottom row (if top<=bottom), left col (if left<=right).", "Always guard the bottom and left sweeps after updating top/right."),
      p("3.2 Medium", "Subarray Sum Equals K", "Medium", "subarray-sum-equals-k", 560, "Count all subarrays summing to k using prefix sum frequencies.", "Add freq[prefix - k] to ans at each element, then increment freq[prefix].", "Use collections.defaultdict(int) initialized with freq[0] = 1."),
      p("3.3 Hard", "Pascal's Triangle", "Easy", "pascals-triangle", 118, "Generate binomial coefficients row-by-row in O(n^2).", "Each inner entry is prev_row[j-1] + prev_row[j]; edges are 1.", "Also learn the O(r) nCr formula: res = res * (n - i) // (i + 1)."),
      p("3.3 Hard", "Majority Element II (> N/3 times)", "Medium", "majority-element-ii", 229, "Extend Boyer-Moore voting to two simultaneous candidates.", "Maintain c1, c2 and counts; verify actual counts > n // 3 in a second pass.", "Watch the order of if/elif: check x == c1 and x == c2 BEFORE count == 0!"),
      p("3.3 Hard", "3Sum", "Medium", "3sum", 15, "Sort + fixed i + two-pointer sweep with duplicate skipping.", "Sort nums; skip duplicate i, then run l/r pointers skipping duplicate matches.", "Break early if nums[i] > 0 since sum can never reach 0."),
      p("3.3 Hard", "4Sum", "Medium", "4sum", 18, "Generalize k-sum pattern: two outer loops + two-pointer inner sweep.", "Sort nums; skip duplicates for i, j, l, r carefully.", "Python handles large sums natively—no integer overflow worries."),
      p("3.3 Hard", "Largest Subarray with 0 Sum", "Medium", null, null, "Special case of prefix sum hashmap: track earliest index of each prefix.", "If prefix == 0, length is i+1; else if prefix in seen, i - seen[prefix].", "Store seen.setdefault(prefix, i) to keep only the earliest index."),
      p("3.3 Hard", "Count Subarrays with Given XOR K", "Medium", null, null, "Same prefix pattern as Subarray Sum K, replacing + with XOR (^).", "If prefix_xor ^ k was seen earlier, those prefixes form valid subarrays.", "Use defaultdict(int); seed seen[0] = 1."),
      p("3.3 Hard", "Merge Overlapping Subintervals", "Medium", "merge-intervals", 56, "Foundational interval sorting and merging pattern.", "Sort by start time; if cur[0] <= merged[-1][1], extend merged[-1][1] = max(...).", "intervals.sort(key=lambda x: x[0]) is fast and clean."),
      p("3.3 Hard", "Merge Two Sorted Arrays Without Extra Space", "Easy", "merge-sorted-array", 88, "Merge backwards from the end to avoid overwriting elements.", "Fill nums1 from index m+n-1 backward comparing nums1[m-1] and nums2[n-1].", "Also know Gap Method (Shell Sort style) for two separate arrays."),
      p("3.3 Hard", "Find Repeating and Missing Number", "Medium", "find-missing-and-repeated-values", 2965, "Solve via math equations (sum & sum-of-squares) or XOR partitioning.", "Set up S - S_n = x - y and S2 - S2_n = x^2 - y^2 to solve for x, y.", "Python handles squared sums cleanly with exact integer division //."),
      p("3.3 Hard", "Count Inversions", "Hard", null, null, "Classic Merge Sort application: count pairs i < j with arr[i] > arr[j].", "During merge, whenever right[j] < left[i], add (mid - i + 1) inversions.", "Write merge sort cleanly using helper function returning inversion count."),
      p("3.3 Hard", "Reverse Pairs", "Hard", "reverse-pairs", 493, "Modified Merge Sort where comparison condition differs from merge order.", "Count pairs with nums[i] > 2 * nums[j] BEFORE merging the two sorted halves.", "Keep counting loop separate from merge loop to stay O(n log n)."),
      p("3.3 Hard", "Maximum Product Subarray", "Medium", "maximum-product-subarray", 152, "Track both max and min products (or prefix & suffix products) due to negatives.", "Two negatives make a positive, and 0 resets the product to 1.", "Prefix + suffix scan in one loop is super short and bug-free."),
    ],
  },
  {
    id: 4,
    name: "Binary Search",
    phase: "Phase 1: Foundations",
    shortName: "Binary Search",
    description:
      "32 problems mastering 1D lower/upper bounds, rotated arrays, Binary Search on Answers, and 2D matrix search.",
    beginnerSummary:
      "Binary Search cuts your search space in half every step, turning O(n) into O(log n). Beyond sorted arrays, its superpower is 'Binary Search on Answers'—searching over possible speeds, capacities, or distances.",
    realWorldAnalogy:
      "Finding a word in a dictionary by opening straight to the middle and discarding half the pages every time.",
    pythonToolkit: [
      "mid = lo + (hi - lo) // 2",
      "bisect.bisect_left / bisect_right",
      "Feasibility predicate def can(mid) -> bool",
      "math.ceil(a / b) == (a + b - 1) // b",
    ],
    pythonStarterCode: `def binary_search_answer(lo, hi, can):\n    ans = hi\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if can(mid):\n            ans = mid\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return ans`,
    problems: [
      p("4.1 BS on 1D Arrays", "Binary Search to Find X in Sorted Array", "Easy", "binary-search", 704, "Template for every binary search problem you will ever write.", "Maintain [lo, hi]; compare nums[mid] with target and halve interval.", "In Python, (lo + hi) // 2 never overflows."),
      p("4.1 BS on 1D Arrays", "Implement Lower Bound", "Easy", null, null, "First index where arr[idx] >= target—equivalent to bisect_left.", "When arr[mid] >= x, record ans = mid and search left (hi = mid - 1).", "Compare your loop against bisect.bisect_left(arr, x)."),
      p("4.1 BS on 1D Arrays", "Implement Upper Bound", "Easy", null, null, "First index where arr[idx] > target—equivalent to bisect_right.", "When arr[mid] > x, record ans = mid and search left (hi = mid - 1).", "Compare your loop against bisect.bisect_right(arr, x)."),
      p("4.1 BS on 1D Arrays", "Search Insert Position", "Easy", "search-insert-position", 35, "Direct application of Lower Bound in LeetCode.", "Find smallest index with nums[i] >= target (defaults to len(nums)).", "bisect_left(nums, target) solves it in 1 line after mastering the loop."),
      p("4.1 BS on 1D Arrays", "Floor and Ceil in Sorted Array", "Easy", null, null, "Simultaneously find largest <= x (floor) and smallest >= x (ceil).", "Ceil is lower bound; floor updates ans when arr[mid] <= x and moves right.", "Check edge cases when x < arr[0] or x > arr[-1]."),
      p("4.1 BS on 1D Arrays", "Find First and Last Position of Element", "Medium", "find-first-and-last-position-of-element-in-sorted-array", 34, "Combine Lower Bound and Upper Bound - 1 to locate duplicate spans.", "Run two binary searches: one biased left, one biased right.", "Verify nums[first] == target before returning."),
      p("4.1 BS on 1D Arrays", "Count Occurrences in Sorted Array", "Easy", null, null, "Compute count in O(log n) as (last - first + 1).", "Reuse first and last occurrence binary searches.", "Return 0 immediately if first == -1."),
      p("4.1 BS on 1D Arrays", "Search in Rotated Sorted Array I", "Medium", "search-in-rotated-sorted-array", 33, "Identify which half [lo..mid] or [mid..hi] is strictly sorted.", "Check if target lies within the sorted half's bounds to discard the other half.", "Check nums[lo] <= nums[mid] carefully (<= handles 2-element subarrays)."),
      p("4.1 BS on 1D Arrays", "Search in Rotated Sorted Array II (Duplicates)", "Medium", "search-in-rotated-sorted-array-ii", 81, "Handle ambiguous duplicates when nums[lo] == nums[mid] == nums[hi].", "Shrink lo += 1, hi -= 1 only when all three match; otherwise same as part I.", "Worst-case becomes O(n) when almost all elements are equal."),
      p("4.1 BS on 1D Arrays", "Find Minimum in Rotated Sorted Array", "Medium", "find-minimum-in-rotated-sorted-array", 153, "Find pivot point by picking minimum from the sorted half and moving to unsorted half.", "If nums[lo] <= nums[mid], ans = min(ans, nums[lo]) and lo = mid + 1.", "Early break when nums[lo] <= nums[hi] -> ans = min(ans, nums[lo])."),
      p("4.1 BS on 1D Arrays", "Find Out How Many Times Array is Rotated", "Easy", null, null, "Index of the minimum element equals the rotation count.", "Track both min_val and min_idx in rotated minimum binary search.", "Great confidence check after #153."),
      p("4.1 BS on 1D Arrays", "Single Element in a Sorted Array", "Medium", "single-element-in-a-sorted-array", 540, "Use index parity (even, odd) before single vs (odd, even) after single.", "Check boundary elements first, then search [1..n-2] using mid parity.", "XOR trick: mid ^ 1 gives partner index (even->+1, odd->-1)!"),
      p("4.1 BS on 1D Arrays", "Find Peak Element", "Medium", "find-peak-element", 162, "Binary search works even on unsorted arrays via slope direction.", "If nums[mid] < nums[mid + 1], a peak is guaranteed on the right.", "Handle index 0 and n - 1 explicitly before searching [1..n-2]."),
      p("4.2 BS on Answers", "Find Square Root of a Number", "Easy", "sqrtx", 69, "Your first Binary Search on Answers problem.", "Search mid in [0, x]: if mid * mid <= x, save ans and move right.", "Python ints don't overflow on mid * mid."),
      p("4.2 BS on Answers", "Find Nth Root of M", "Easy", null, null, "Generalize square root binary search with safe power comparison.", "Compute mid**n; if > m stop early so huge powers don't slow down.", "Return -1 if exact integer root doesn't exist."),
      p("4.2 BS on Answers", "Koko Eating Bananas", "Medium", "koko-eating-bananas", 875, "Classic minimum-feasible-rate Binary Search on Answer.", "Search speed k in [1, max(piles)]; check total hours <= h.", "Use (p + k - 1) // k for fast integer ceiling division."),
      p("4.2 BS on Answers", "Minimum Number of Days to Make M Bouquets", "Medium", "minimum-number-of-days-to-make-m-bouquets", 1482, "Count adjacent bloomed flowers at candidate day mid.", "If m * k > len(bloomDay), return -1 immediately; otherwise binary search [min, max].", "Track consecutive streak and reset to 0 whenever flower > mid."),
      p("4.2 BS on Answers", "Find the Smallest Divisor Given a Threshold", "Medium", "find-the-smallest-divisor-given-a-threshold", 1283, "Minimize divisor d such that sum(ceil(x / d)) <= threshold.", "Search d in [1, max(nums)]; monotonic decreasing sum as d grows.", "sum((x + d - 1) // d for x in nums) is concise and readable."),
      p("4.2 BS on Answers", "Capacity to Ship Packages Within D Days", "Medium", "capacity-to-ship-packages-within-d-days", 1011, "Partition contiguous weights in order—identical pattern to Book Allocation.", "Search capacity in [max(weights), sum(weights)]; greedily pack each day.", "Lower bound MUST be max(weights), otherwise a heavy item never fits!"),
      p("4.2 BS on Answers", "Kth Missing Positive Number", "Easy", "kth-missing-positive-number", 1539, "Compute missing count before index mid: arr[mid] - (mid + 1).", "Binary search first index where missing >= k; answer is lo + k.", "Try tracing [2, 3, 4, 7, 11] with k = 5 to see why lo + k works."),
      p("4.2 BS on Answers", "Aggressive Cows", "Hard", null, null, "Maximize the minimum distance between k cows placed in sorted stalls.", "Sort stalls first! Predicate: can we greedily place k cows >= mid apart?", "Note: here we MAXIMIZE the feasible answer, so move lo = mid + 1 on True."),
      p("4.2 BS on Answers", "Allocate Books (Book Allocation Problem)", "Hard", null, null, "Minimize the maximum pages assigned to any student.", "Search [max(pages), sum(pages)]; count students needed if cap is mid.", "Return -1 if len(books) < students."),
      p("4.2 BS on Answers", "Split Array Largest Sum", "Hard", "split-array-largest-sum", 410, "Exact LeetCode counterpart of Book Allocation.", "Minimize largest subarray sum across k contiguous splits.", "Same greedy partition helper as Ship Packages (#1011)."),
      p("4.2 BS on Answers", "Painter's Partition Problem", "Hard", null, null, "Identical min-of-max contiguous partition pattern.", "Search max time in [max(boards), sum(boards)].", "Reuse the exact split predicate from #410."),
      p("4.2 BS on Answers", "Minimize Max Distance to Gas Station", "Hard", "minimize-max-distance-to-gas-station", 774, "Binary search on floating-point answer (or heap).", "On answer: count stations needed inside each gap for max distance mid.", "Use while hi - lo > 1e-6: for float binary search."),
      p("4.2 BS on Answers", "Median of Two Sorted Arrays", "Hard", "median-of-two-sorted-arrays", 4, "Partition the smaller array so left half has (n1+n2+1)//2 elements.", "Ensure l1 <= r2 and l2 <= r1; check parity of total length for median.", "Always binary search on the shorter array to guarantee O(log(min(m, n)))."),
      p("4.2 BS on Answers", "Kth Element of Two Sorted Arrays", "Medium", null, null, "Generalization of Median of Two Sorted Arrays for arbitrary k.", "Partition sizes sum to k; binary search cut1 in [max(0, k - n2), min(k, n1)].", "Return max(l1, l2) once valid partition is found."),
      p("4.3 BS on 2D Arrays", "Find Row with Maximum Number of 1s", "Easy", null, null, "Use Lower Bound on each sorted binary row in O(m log n).", "Find first index of 1 in row; count of 1s is cols - idx.", "Or start at top-right corner for O(m + n) linear staircase."),
      p("4.3 BS on 2D Arrays", "Search a 2D Matrix", "Medium", "search-a-2d-matrix", 74, "Treat sorted m x n matrix as a flattened 1D array of length m * n.", "Map mid -> row = mid // cols, col = mid % cols.", "O(log(m * n)) time, O(1) space."),
      p("4.3 BS on 2D Arrays", "Search a 2D Matrix II", "Medium", "search-a-2d-matrix-ii", 240, "Staircase search when rows and columns are independently sorted.", "Start at top-right (0, cols-1): too big -> col--, too small -> row++.", "O(m + n) time—can also start at bottom-left."),
      p("4.3 BS on 2D Arrays", "Find a Peak Element II", "Medium", "find-a-peak-element-ii", 1901, "Binary search across columns, picking the max element in mid column.", "Compare mid-col max with left and right neighbors to discard half the columns.", "O(m log n) time cleanly avoids 2D local-max traps."),
      p("4.3 BS on 2D Arrays", "Matrix Median (Row-wise Sorted)", "Hard", null, null, "Binary search over value space [min, max], counting <= mid via bisect_right.", "Smallest value x such that count(<= x) > (m * n) // 2 is the median.", "Uses bisect_right on each row for O(log(range) * m log n)."),
    ],
  },
  {
    id: 5,
    name: "Strings (Basic & Medium)",
    phase: "Phase 1: Foundations",
    shortName: "Strings",
    description:
      "15 core string manipulation problems covering parsing, anagrams, palindromes, and substring counting.",
    beginnerSummary:
      "In Python, strings are immutable sequences of characters. You'll practice building strings efficiently with lists + ''.join(), character frequency counting, and expanding around palindrome centers.",
    realWorldAnalogy:
      "Working with beads on a necklace—you can inspect any position, count colors, or read forwards and backwards.",
    pythonToolkit: [
      "''.join(chars)",
      "ord(ch) - ord('a')",
      "s.split() & ' '.join()",
      "Counter(s) & defaultdict(int)",
    ],
    pythonStarterCode: `# Always collect characters in a list, then join\nout = []\nfor ch in s:\n    if ch.isalnum():\n        out.append(ch.lower())\nreturn ''.join(out)`,
    problems: [
      p("5.1 Basic & Easy", "Remove Outermost Parentheses", "Easy", "remove-outermost-parentheses", 1021, "Track nesting depth without allocating an explicit stack.", "Append '(' only if depth > 0 before increment; ')' only if depth > 1.", "Accumulate into a list and return ''.join(res)."),
      p("5.1 Basic & Easy", "Reverse Words in a String", "Medium", "reverse-words-in-a-string", 151, "Clean whitespace handling and word reversal.", "In Python: ' '.join(s.split()[::-1]); also practice O(1) char-array reverse.", "s.split() with no args automatically collapses multiple spaces & trims."),
      p("5.1 Basic & Easy", "Largest Odd Number in String", "Easy", "largest-odd-number-in-string", 1903, "Greedy scan from the right—any number ending in an odd digit is odd.", "Walk backward from len(num)-1; return num[:i+1] at first odd digit.", "Check int(num[i]) % 2 == 1 (or num[i] in '13579')."),
      p("5.1 Basic & Easy", "Longest Common Prefix", "Easy", "longest-common-prefix", 14, "Compare characters vertically or compare min and max strings lexicographically.", "Sort strs or zip(*strs) and stop at first mismatch.", "min(strs) and max(strs) reduce it to comparing just two strings!"),
      p("5.1 Basic & Easy", "Isomorphic Strings", "Easy", "isomorphic-strings", 205, "Check one-to-one bijection between two strings using two maps.", "Both s->t and t->s mappings must stay consistent.", "len(set(zip(s, t))) == len(set(s)) == len(set(t)) is a neat Python check!"),
      p("5.1 Basic & Easy", "Rotate String", "Easy", "rotate-string", 796, "All rotations of s appear as substrings of s + s.", "Check len(s) == len(goal) and goal in (s + s).", "Also learn KMP/rolling hash for O(n) worst-case matching."),
      p("5.1 Basic & Easy", "Valid Anagram", "Easy", "valid-anagram", 242, "Verify identical character counts in O(n) time.", "Use Counter(s) == Counter(t) or a 26-slot frequency array.", "Quick length check first: if len(s) != len(t): return False."),
      p("5.2 Medium Strings", "Sort Characters By Frequency", "Medium", "sort-characters-by-frequency", 451, "Bucket sort or sort Counter items by descending frequency.", "Counter(s).most_common() returns characters sorted by frequency.", "Return ''.join(ch * cnt for ch, cnt in Counter(s).most_common())."),
      p("5.2 Medium Strings", "Maximum Nesting Depth of Parentheses", "Easy", "maximum-nesting-depth-of-the-parentheses", 1614, "Single-pass depth counter.", "Increment depth on '(', update best = max(best, depth), decrement on ')'.", "O(n) time, O(1) space."),
      p("5.2 Medium Strings", "Roman to Integer", "Easy", "roman-to-integer", 13, "Handle subtractive pairs (IV, IX, XL...) cleanly.", "If val[s[i]] < val[s[i + 1]], subtract val[s[i]], else add it.", "Store mapping in a small dict {'I': 1, 'V': 5, ...}."),
      p("5.2 Medium Strings", "String to Integer (atoi)", "Medium", "string-to-integer-atoi", 8, "Careful state parsing: whitespace -> sign -> digits -> 32-bit clamp.", "Stop immediately at first non-digit character after digits start.", "Clamp result to [-2**31, 2**31 - 1] since Python ints don't overflow."),
      p("5.2 Medium Strings", "Count Number of Substrings with K Distinct Chars", "Medium", null, null, "Exact(K) = AtMost(K) - AtMost(K - 1) sliding window trick.", "Reuse an atMostK(s, k) helper with a char frequency dict.", "This AtMost(K) - AtMost(K-1) pattern repeats in Step 10!"),
      p("5.2 Medium Strings", "Longest Palindromic Substring", "Medium", "longest-palindromic-substring", 5, "Expand around each of the 2n - 1 centers (odd and even lengths).", "For each center (l, r), expand while l >= 0 and r < n and s[l] == s[r].", "O(n^2) time, O(1) space—clean and interview-standard."),
      p("5.2 Medium Strings", "Sum of Beauty of All Substrings", "Medium", "sum-of-beauty-of-all-substrings", 1781, "Iterate all start indices i and maintain 26-char frequency counts as j expands.", "Beauty is max(freq) - min(non-zero freq).", "Ignore zero counts when taking min: min(v for v in freq if v > 0)."),
      p("5.2 Medium Strings", "Reverse Words in String (Palindromic / Clean Follow-up)", "Medium", null, null, "Consolidate in-place two-pointer word reversal without split().", "Trim extra spaces, reverse entire char list, then reverse each word.", "Good practice for interviews that forbid .split()."),
    ],
  },
  {
    id: 6,
    name: "Learn LinkedList",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Linked Lists",
    description:
      "31 problems covering Singly & Doubly Linked Lists, fast/slow pointers, cycle math, sorting, and cloning random pointers.",
    beginnerSummary:
      "Unlike Python lists (which sit contiguously in memory), a Linked List is a chain of Node(val, next) objects. You can insert or delete in O(1) once you have a pointer, using dummy nodes and slow/fast pointers.",
    realWorldAnalogy:
      "A treasure hunt where every clue tells you the exact location of the next clue.",
    pythonToolkit: [
      "class ListNode: def __init__(self, val=0, next=None)",
      "dummy = ListNode(0)",
      "slow, fast pointers",
      "prev, cur, nxt 3-pointer reversal",
    ],
    pythonStarterCode: `# Dummy head avoids edge cases on head deletion/insertion\ndummy = ListNode(0, head)\nprev, cur = dummy, head\nwhile cur:\n    nxt = cur.next\n    ...\n    cur = nxt\nreturn dummy.next`,
    problems: [
      p("6.1 Learn 1D LinkedList", "Introduction to LinkedList (Array to LL)", "Easy", null, null, "Define Python ListNode class and build a linked list from a Python list.", "Keep head and tail pointers while appending new ListNode(x).", "Print nodes safely with a while cur: cur = cur.next loop."),
      p("6.1 Learn 1D LinkedList", "Inserting a Node in LinkedList", "Easy", null, null, "Practice inserting at head, tail, and position k.", "Set new_node.next BEFORE re-linking prev.next so you don't lose the chain!", "Dummy node unifies head insertion with middle insertion."),
      p("6.1 Learn 1D LinkedList", "Delete Node in a Linked List", "Medium", "delete-node-in-a-linked-list", 237, "Clever O(1) deletion when you aren't given the head pointer.", "Copy node.next.val into node.val, then skip node.next.", "node.val = node.next.val; node.next = node.next.next."),
      p("6.1 Learn 1D LinkedList", "Find Length of LinkedList", "Easy", null, null, "Basic linked list traversal template.", "Walk cur = head until None, counting steps.", "O(n) time, O(1) space."),
      p("6.1 Learn 1D LinkedList", "Search an Element in LinkedList", "Easy", null, null, "Sequential traversal with early return.", "Return True/index when cur.val == target.", "Guard against empty list (head is None)."),
      p("6.2 Doubly LinkedList", "Introduction to Doubly Linked List", "Easy", null, null, "Maintain both next and prev pointers cleanly.", "Link node.prev = tail and tail.next = node.", "Helps power LRU Cache (Step 9)!"),
      p("6.2 Doubly LinkedList", "Insert a Node in Doubly Linked List", "Easy", null, null, "Update 4 pointers without breaking forward or backward links.", "Wire new_node.next and new_node.prev before updating neighbors.", "Check None before accessing neighbor.prev."),
      p("6.2 Doubly LinkedList", "Delete a Node in Doubly Linked List", "Easy", null, null, "Bridge node.prev and node.next around deleted node.", "Handle head, tail, and single-node edge cases cleanly.", "If node.prev: node.prev.next = node.next; if node.next: node.next.prev = node.prev."),
      p("6.2 Doubly LinkedList", "Reverse a Doubly Linked List", "Easy", null, null, "Swap prev and next pointers at every node in one pass.", "Swap cur.prev, cur.next = cur.next, cur.prev, then move cur = cur.prev.", "Track last non-None node as the new head."),
      p("6.3 Medium Problems of LL", "Middle of the Linked List", "Easy", "middle-of-the-linked-list", 876, "Tortoise and Hare (slow +1, fast +2) finds middle in a single pass.", "While fast and fast.next: slow = slow.next; fast = fast.next.next.", "Returns second middle for even length, matching #876."),
      p("6.3 Medium Problems of LL", "Reverse Linked List (Iterative)", "Easy", "reverse-linked-list", 206, "Most-tested linked list primitive; master the 3-pointer flip.", "Save nxt = cur.next, point cur.next = prev, advance prev = cur, cur = nxt.", "Return prev at the end."),
      p("6.3 Medium Problems of LL", "Reverse Linked List (Recursive)", "Easy", null, null, "Understand post-order pointer reversal on the recursion stack.", "new_head = reverse(head.next); head.next.next = head; head.next = None.", "Keep iterative as default in Python for >1000 nodes."),
      p("6.3 Medium Problems of LL", "Linked List Cycle", "Easy", "linked-list-cycle", 141, "Floyd's cycle detection in O(1) space.", "If fast catches up to slow (slow is fast), a cycle exists.", "Use `is` for node identity comparison in Python."),
      p("6.3 Medium Problems of LL", "Linked List Cycle II (Find Starting Node)", "Medium", "linked-list-cycle-ii", 142, "Math behind Floyd's algorithm: reset slow to head after meeting.", "Move both slow and fast by 1 step until they meet at cycle entry.", "Return None if fast hits None."),
      p("6.3 Medium Problems of LL", "Length of Loop in Linked List", "Easy", null, null, "Once slow == fast inside loop, walk around once counting steps.", "Keep fast fixed, advance slow step-by-step until slow is fast again.", "Returns 0 if no cycle."),
      p("6.3 Medium Problems of LL", "Palindrome Linked List", "Easy", "palindrome-linked-list", 234, "Combine Middle of LL + Reverse Second Half + Compare.", "Find middle, reverse second half in-place, compare halves (optionally restore).", "O(n) time, O(1) space."),
      p("6.3 Medium Problems of LL", "Odd Even Linked List", "Medium", "odd-even-linked-list", 328, "Weave odd-indexed and even-indexed chains in-place, then attach.", "Keep odd, even, and even_head; link odd.next = even_head at end.", "Guard if not head or not head.next."),
      p("6.3 Medium Problems of LL", "Remove Nth Node From End of List", "Medium", "remove-nth-node-from-end-of-list", 19, "Two pointers separated by gap n using a dummy head.", "Advance fast n steps, then move slow & fast until fast.next is None.", "Dummy node eliminates special case for deleting the head."),
      p("6.3 Medium Problems of LL", "Delete the Middle Node of a Linked List", "Medium", "delete-the-middle-node-of-a-linked-list", 2095, "Fast starts 2 steps ahead (or track prev) so slow lands before middle.", "With fast = head.next.next, slow stops right before the middle node.", "Return None if head.next is None."),
      p("6.3 Medium Problems of LL", "Sort List (Merge Sort on LL)", "Medium", "sort-list", 148, "O(n log n) time, O(log n) stack sorting without random access.", "Split with slow/fast (fast = head.next), sort halves, merge two sorted lists.", "Remember to cut left half: slow.next = None before recursing!"),
      p("6.3 Medium Problems of LL", "Sort a Linked List of 0s, 1s and 2s", "Easy", null, null, "Create three dummy sub-lists (zero, one, two) and stitch them together.", "Route each node into one of 3 tails without creating new ListNodes.", "Terminate two_tail.next = None to prevent accidental cycles!"),
      p("6.3 Medium Problems of LL", "Intersection of Two Linked Lists", "Easy", "intersection-of-two-linked-lists", 160, "Equalize path lengths by switching heads upon reaching None.", "pA = headB if pA is None else pA.next; same for pB.", "Both meet at intersection or both become None simultaneously."),
      p("6.3 Medium Problems of LL", "Add 1 to a Number Represented by LL", "Medium", null, null, "Reverse -> add carry -> reverse back (or recursive carry propagation).", "Propagate carry=1 from tail; if carry remains, prepend ListNode(1).", "Reverse-add-reverse runs in O(1) extra space."),
      p("6.3 Medium Problems of LL", "Add Two Numbers", "Medium", "add-two-numbers", 2, "Digit-by-digit elementary addition with carry and dummy head.", "Loop while l1 or l2 or carry: total = v1 + v2 + carry; divmod(total, 10).", "carry, digit = divmod(total, 10) is super clean in Python."),
      p("6.4 Medium Problems of DLL", "Delete All Occurrences of a Key in DLL", "Easy", null, null, "Practice safe neighbor rewiring in a doubly linked list.", "When deleting head, remember to advance head = cur.next.", "Cleanly update prev.next and next.prev."),
      p("6.4 Medium Problems of DLL", "Find Pairs with Given Sum in Sorted DLL", "Easy", null, null, "Run converging two pointers (left from head, right from tail).", "While left.val < right.val: adjust based on sum vs target.", "O(n) time, O(1) space."),
      p("6.4 Medium Problems of DLL", "Remove Duplicates from Sorted DLL", "Easy", null, null, "Skip consecutive equal nodes and fix prev pointer.", "If cur.next and cur.val == cur.next.val, unlink cur.next.", "Only advance cur when cur.next has a different value."),
      p("6.5 Hard Problems of LL", "Reverse Nodes in k-Group", "Hard", "reverse-nodes-in-k-group", 25, "Hardest pointer-manipulation staple: reverse blocks of size k.", "Check k nodes remain ahead; reverse k nodes, stitch prev_group_tail and next_group_head.", "Draw the 4 connecting pointers before coding."),
      p("6.5 Hard Problems of LL", "Rotate List", "Medium", "rotate-list", 61, "Connect tail to head to form a ring, then break at (n - k % n).", "Compute length n, set tail.next = head, walk (n - k % n) steps, break.", "Return head if not head or k % n == 0."),
      p("6.5 Hard Problems of LL", "Flattening a Linked List", "Medium", null, null, "Merge bottom-linked sorted sublists recursively using mergeTwoLists.", "Flatten right sublist first, then merge current vertical list with flattened right.", "Use bottom pointer instead of next when merging."),
      p("6.5 Hard Problems of LL", "Copy List with Random Pointer", "Medium", "copy-list-with-random-pointer", 138, "Interleave copy nodes right after originals (O(1) space) or use a dict {old: new}.", "3 passes: interleave copies -> wire copy.random = orig.random.next -> detach lists.", "Also write the simple dict version first: clones = {None: None}."),
    ],
  },
  {
    id: 7,
    name: "Recursion (PatternWise)",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Recursion & Backtracking",
    description:
      "25 problems mastering Pick/Not-Pick subsequences, Combination Sum, Subsets, N-Queens, Sudoku Solver, and Rat in a Maze.",
    beginnerSummary:
      "Recursion + Backtracking lets you explore all combinations, permutations, and constraint puzzles cleanly. Master the 'Take / Not Take' and 'Loop-over-choices' templates and 80% of backtracking becomes effortless.",
    realWorldAnalogy:
      "Walking through a maze: drop breadcrumbs at a fork, try one path, and pick up your breadcrumb if you hit a dead end.",
    pythonToolkit: [
      "path.append(x); dfs(...); path.pop()",
      "path[:] shallow copy when saving answer",
      "sets for O(1) N-Queens column/diagonal checks",
      "sys.setrecursionlimit(10**6)",
    ],
    pythonStarterCode: `# Classic Take / Not-Take Subsequence Backtracking\ndef dfs(i, path):\n    if i == len(nums):\n        ans.append(path[:])  # copy!\n        return\n    path.append(nums[i])\n    dfs(i + 1, path)\n    path.pop()\n    dfs(i + 1, path)`,
    problems: [
      p("7.1 Get a Strong Hold", "Recursive Implementation of atoi()", "Medium", null, null, "Convert iterative parsing state into clean recursive steps.", "Pass index and accumulated number; clamp at 32-bit bounds.", "Handle sign and whitespace before entering digit recursion."),
      p("7.1 Get a Strong Hold", "Pow(x, n) — Binary Exponentiation", "Medium", "powx-n", 50, "Compute x^n in O(log n) using squaring.", "If n < 0 invert x and negate n; x^n = (x^2)^(n//2).", "Check n % 2 == 1 to multiply extra x."),
      p("7.1 Get a Strong Hold", "Count Good Numbers", "Medium", "count-good-numbers", 1922, "Combine modular binary exponentiation with combinatorics.", "Even positions have 5 choices, odd have 4: 5^ceil(n/2) * 4^floor(n/2) mod 10^9+7.", "Python built-in pow(base, exp, MOD) performs fast modular exponentiation!"),
      p("7.1 Get a Strong Hold", "Sort a Stack using Recursion", "Medium", null, null, "Practice recursive insertion without auxiliary data structures.", "Pop top, sort remaining stack, then recursively insert top in sorted order.", "In Python, use a list as stack (append / pop)."),
      p("7.1 Get a Strong Hold", "Reverse a Stack using Recursion", "Medium", null, null, "Learn insertAtBottom helper using only the call stack.", "Pop top, reverse rest, then insertAtBottom(stack, top).", "O(n^2) time, O(n) call stack."),
      p("7.2 Subsequences Pattern", "Generate All Binary Strings Without Consecutive 1s", "Medium", null, null, "First constrained choice recursion.", "Only append '1' if previous char wasn't '1'.", "Pass prev_char or build list of chars."),
      p("7.2 Subsequences Pattern", "Generate Parentheses", "Medium", "generate-parentheses", 22, "Maintain open_count <= n and close_count < open_count invariants.", "Add '(' when open < n; add ')' when close < open.", "Only explores valid prefixes—zero wasted branches."),
      p("7.2 Subsequences Pattern", "Subsets (Power Set)", "Medium", "subsets", 78, "Fundamental Take / Not-Take recursion (also solvable with bitmask).", "At index i, branch on including nums[i] and skipping nums[i].", "Always append path[:] or list(path) to avoid mutating saved subsets!"),
      p("7.2 Subsequences Pattern", "Better String (Count Distinct Subsequences)", "Hard", null, null, "Compare DP / recursion for counting unique subsequences.", "Track last seen index of each char to subtract duplicate counts.", "Return string with more distinct subsequences."),
      p("7.2 Subsequences Pattern", "Check if Subsequence with Sum K Exists", "Medium", null, null, "Learn early-return boolean recursion to stop as soon as True is found.", "If dfs(...) returns True, immediately return True without exploring other branch.", "Prune when cur_sum > k (if all numbers positive)."),
      p("7.2 Subsequences Pattern", "Count Subsequences with Sum K", "Medium", null, null, "Return integer 1/0 at base case and sum left + right branches.", "Base case: return 1 if cur == k else 0 when i == n.", "Watch out for 0s in array—don't stop early before i == n!"),
      p("7.2 Subsequences Pattern", "Combination Sum", "Medium", "combination-sum", 39, "Unlimited reuse of elements: stay on index i when picking.", "Pick -> dfs(i, rem - c[i]); Skip -> dfs(i + 1, rem).", "Sort candidates to prune immediately when c[i] > rem."),
      p("7.2 Subsequences Pattern", "Combination Sum II", "Medium", "combination-sum-ii", 40, "Unique combinations with duplicates in input: sort + skip same-level duplicates.", "In for-loop from start: if j > start and c[j] == c[j-1]: continue.", "Move to j + 1 since each element is used at most once."),
      p("7.2 Subsequences Pattern", "Subset Sums I", "Easy", null, null, "Generate sums of all 2^n subsets without storing full paths.", "Pass running sum in recursion: dfs(i + 1, s + arr[i]) and dfs(i + 1, s).", "Sort final sums list before returning."),
      p("7.2 Subsequences Pattern", "Subsets II (With Duplicates)", "Medium", "subsets-ii", 90, "Sort nums and skip duplicates at the same recursion depth.", "Append path[:] at EVERY recursion entry, not just leaf nodes.", "if j > idx and nums[j] == nums[j - 1]: continue."),
      p("7.2 Subsequences Pattern", "Combination Sum III", "Medium", "combination-sum-iii", 216, "Choose k distinct digits from 1..9 summing to n.", "Prune when len(path) > k or rem < 0.", "Range is tiny (1..9), runs instantaneously."),
      p("7.2 Subsequences Pattern", "Letter Combinations of a Phone Number", "Medium", "letter-combinations-of-a-phone-number", 17, "Cartesian product backtracking over digit-to-letters map.", "Handle empty digits == '' returning [] as base edge case.", "Store digit map in a dict {'2': 'abc', ...}."),
      p("7.3 Trying All Combos / Hard", "Palindrome Partitioning", "Medium", "palindrome-partitioning", 131, "Cut string at every index j >= i where s[i:j+1] is a palindrome.", "Try prefix cuts; recurse on j + 1 and pop cut on backtrack.", "Check sub == sub[::-1] cleanly in Python."),
      p("7.3 Trying All Combos / Hard", "Word Search", "Medium", "word-search", 79, "4-directional grid DFS with in-place visited marking.", "Temporarily overwrite board[r][c] = '#' and restore it after DFS returns.", "Check freq of chars first as a quick pruning optimization."),
      p("7.3 Trying All Combos / Hard", "N-Queens", "Hard", "n-queens", 51, "Classic constraint backtracking using O(1) column and diagonal sets.", "Track cols, pos_diag (r + c), and neg_diag (r - c) in Python sets.", "Build board strings from queen column positions when r == n."),
      p("7.3 Trying All Combos / Hard", "Rat in a Maze Problem", "Medium", null, null, "Lexicographical 4-way grid backtracking ('D', 'L', 'R', 'U').", "Iterate directions in D, L, R, U order so paths come out sorted automatically.", "Maintain visited grid or mutate matrix cell during recursion."),
      p("7.3 Trying All Combos / Hard", "Word Break (Backtracking / Memo)", "Medium", "word-break", 139, "Split prefix in wordSet and memoize failed/successful indices.", "Convert wordDict to set first; use @lru_cache(None) on dfs(start).", "Memoization turns exponential backtracking into O(n^2)!"),
      p("7.3 Trying All Combos / Hard", "M-Coloring Problem", "Medium", null, null, "Color graph vertices with <= M colors so no edge shares a color.", "Try colors 1..M at node u; verify neighbors don't have that color.", "Return True immediately upon coloring all V nodes."),
      p("7.3 Trying All Combos / Hard", "Sudoku Solver", "Hard", "sudoku-solver", 37, "Fill empty '.' cells with '1'..'9' checking row, col, and 3x3 box.", "Track row_used, col_used, box_used sets (box = (r//3)*3 + c//3) for O(1) validity.", "Precomputing empty cells list speeds up Python significantly."),
      p("7.3 Trying All Combos / Hard", "Expression Add Operators", "Hard", "expression-add-operators", 282, "Handle operator precedence for '*' by tracking previous operand value.", "For '*', undo prev: cur_val - prev + prev * num, and update prev = prev * num.", "Skip numbers with leading zeros like '05' (i > idx and num[idx] == '0')."),
    ],
  },
  {
    id: 8,
    name: "Bit Manipulation",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Bit Manipulation",
    description:
      "18 problems covering bitmasks, XOR cancellation, power-of-2 checks, sieve of Eratosthenes, and prime factorization.",
    beginnerSummary:
      "Computers store every integer in binary (0s and 1s). Bit manipulation gives O(1) checks for parity, powers of 2, XOR cancellation, and fast prime sieves.",
    realWorldAnalogy:
      "A bank of 32 light switches where flipping or reading a single switch takes instant hardware time.",
    pythonToolkit: [
      "&, |, ^, ~, <<, >>",
      "(n & (n - 1)) clears lowest set bit",
      "bin(n).count('1') / n.bit_count()",
      "n.bit_length()",
    ],
    pythonStarterCode: `# Essential bit tricks in Python\nis_set = (n >> i) & 1\nset_bit = n | (1 << i)\nclear_bit = n & ~(1 << i)\ntoggle_bit = n ^ (1 << i)\nremove_last = n & (n - 1)`,
    problems: [
      p("8.1 Learn Bit Manipulation", "Introduction to Bit Manipulation", "Easy", null, null, "Get, set, and clear the i-th bit using masks (1 << i).", "Get: (n >> i) & 1; Set: n | (1 << i); Clear: n & ~(1 << i).", "Use 0-based or 1-based bit indexing carefully per problem statement."),
      p("8.1 Learn Bit Manipulation", "Check if the i-th Bit is Set or Not", "Easy", null, null, "Fundamental bit-testing operation used in subsets and DP bitmasks.", "Test (n & (1 << i)) != 0 or ((n >> i) & 1) == 1.", "1-liner in Python."),
      p("8.1 Learn Bit Manipulation", "Check if a Number is Odd or Not", "Easy", null, null, "Least significant bit is 1 iff the number is odd.", "Check (n & 1) == 1.", "Faster than modulo in low-level bitmasks."),
      p("8.1 Learn Bit Manipulation", "Check if a Number is Power of 2", "Easy", "power-of-two", 231, "Powers of 2 have exactly one set bit in binary.", "n > 0 and (n & (n - 1)) == 0.", "Always guard n > 0 so 0 and negatives return False."),
      p("8.1 Learn Bit Manipulation", "Count the Number of Set Bits", "Easy", "number-of-1-bits", 191, "Learn Brian Kernighan's loop: n &= (n - 1) jumps only over set bits.", "Loop n &= (n - 1); count += 1 while n > 0.", "In Python 3.10+, n.bit_count() is implemented in C."),
      p("8.1 Learn Bit Manipulation", "Set / Unset the Rightmost Unset Bit", "Easy", null, null, "Understand n | (n + 1) vs n & (n - 1).", "n | (n + 1) flips the rightmost 0 bit to 1.", "Verify when all bits are already 1."),
      p("8.1 Learn Bit Manipulation", "Swap Two Numbers Without Temp Variable", "Easy", null, null, "Understand XOR self-inverse trick: a ^= b; b ^= a; a ^= b.", "Note: in Python a, b = b, a is idiomatic.", "Still know the XOR derivation for interviews."),
      p("8.1 Learn Bit Manipulation", "Divide Two Integers Without Multiplication/Division", "Medium", "divide-two-integers", 29, "Subtract shifted divisors (divisor << k) greedily in O(log^2 N).", "Find largest power of 2 multiple of divisor <= dividend and subtract.", "Apply 32-bit INT_MIN / -1 clamp rule on LeetCode."),
      p("8.2 Interview Problems", "Minimum Bit Flips to Convert Number", "Easy", "minimum-bit-flips-to-convert-number", 2220, "Differing bits are simply set bits in (start ^ goal).", "Return (start ^ goal).bit_count() (or Kernighan loop).", "Clean 1-line XOR insight."),
      p("8.2 Interview Problems", "Find Number Appearing Odd Number of Times", "Easy", null, null, "XOR cancels all even-frequency elements.", "Accumulate ans ^= x across the array.", "Same trick as Single Number #136."),
      p("8.2 Interview Problems", "Power Set using Bit Manipulation", "Medium", "subsets", 78, "Iterate masks 0..(1 << n) - 1 to generate all subsets iteratively.", "Include nums[i] if (mask >> i) & 1.", "Great alternative to recursive backtracking for small n <= 20."),
      p("8.2 Interview Problems", "Find XOR of Numbers from L to R", "Easy", null, null, "Use O(1) pattern for XOR(1..N) based on N % 4, then XOR(1..L-1) ^ XOR(1..R).", "xor_to(n): [n, 1, n+1, 0][n % 4].", "Beautiful O(1) math pattern."),
      p("8.2 Interview Problems", "Single Number III (Two Numbers with Odd Occurrences)", "Medium", "single-number-iii", 260, "Isolate rightmost differing bit of (a ^ b) to partition array into two groups.", "rightmost = xor_all & -xor_all; XOR elements with bit set vs unset.", "Handles negative numbers cleanly in Python using two's complement trick x & -x."),
      p("8.3 Advanced Maths", "Print Prime Factors of a Number", "Easy", null, null, "Divide out factor i while n % i == 0 up to sqrt(n); remaining n > 1 is prime.", "For i in range(2, isqrt(n) + 1): divide out completely.", "O(sqrt(n)) worst case."),
      p("8.3 Advanced Maths", "All Divisors of a Number (Sorted)", "Easy", null, null, "Collect small divisors in one list and paired large divisors in another.", "Avoids sorting O(sqrt(n) log n) by reversing the larger half.", "Check i != n // i for perfect squares."),
      p("8.3 Advanced Maths", "Sieve of Eratosthenes (Count Primes)", "Medium", "count-primes", 204, "Fastest way to find all primes < n in O(n log log n).", "Mark multiples starting from i * i up to n using slice assignment.", "In Python: is_prime[i*i : n : i] = [0] * len(...) is blazing fast!"),
      p("8.3 Advanced Maths", "Prime Factorization using Sieve (SPF)", "Medium", null, null, "Precompute Smallest Prime Factor (SPF) to factorize queries in O(log n).", "While x > 1: append spf[x]; x //= spf[x].", "Ideal when answering many factorization queries."),
      p("8.3 Advanced Maths", "Power(x, n) Modular / Iterative", "Medium", null, null, "Iterative binary exponentiation in O(log n) time and O(1) space.", "Square base each step; multiply into ans when exponent is odd (n & 1).", "Compare with Python's built-in pow(x, n, mod)."),
    ],
  },
  {
    id: 9,
    name: "Stack & Queues",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Stacks & Queues",
    description:
      "30 problems covering stack/queue implementations, infix/postfix/prefix, Monotonic Stack, Histogram, Rain Water, and LRU/LFU Cache.",
    beginnerSummary:
      "Stacks (LIFO) and Queues (FIFO) model undo history, bracket matching, and scheduling. The biggest interview superpower here is the Monotonic Stack—solving 'next greater/smaller element' in O(n).",
    realWorldAnalogy:
      "Stack = pile of dinner plates (last in, first out). Queue = ticket counter line (first in, first out).",
    pythonToolkit: [
      "list as Stack (append / pop)",
      "collections.deque as Queue (append / popleft)",
      "Monotonic stack storing indices",
      "collections.OrderedDict for LRU Cache",
    ],
    pythonStarterCode: `# Monotonic Decreasing Stack (Next Greater Element)\nstack = []  # stores indices\nnge = [-1] * len(nums)\nfor i, x in enumerate(nums):\n    while stack and nums[stack[-1]] < x:\n        nge[stack.pop()] = x\n    stack.append(i)`,
    problems: [
      p("9.1 Learning", "Implement Stack using Arrays", "Easy", null, null, "Understand LIFO push, pop, peek, and size invariants.", "In Python, wrap a list with push, pop, top, is_empty.", "Always check empty before popping."),
      p("9.1 Learning", "Implement Queue using Arrays", "Easy", null, null, "Understand circular buffer indexing (front, rear, count, % capacity).", "Circular array gives O(1) enqueue and dequeue without shifting.", "Never use list.pop(0) in production DSA—use deque or circular index!"),
      p("9.1 Learning", "Implement Stack using Queues", "Easy", "implement-stack-using-queues", 225, "Rotate queue (size - 1) times on push so newest element sits at front.", "Pop takes O(1); push takes O(n) using collections.deque.", "Append x, then for _ in range(len(q) - 1): q.append(q.popleft())."),
      p("9.1 Learning", "Implement Queue using Stacks", "Easy", "implement-queue-using-stacks", 232, "Amortized O(1) queue using input & output stacks.", "Push to s1; pop/peek from s2 (pour s1 -> s2 only when s2 is empty).", "Each element moves at most twice -> O(1) amortized."),
      p("9.1 Learning", "Implement Stack using Linked List", "Easy", null, null, "Dynamic-size stack with O(1) push/pop at the linked list head.", "Push creates node pointing to old top; pop advances top = top.next.", "No capacity overflow."),
      p("9.1 Learning", "Implement Queue using Linked List", "Easy", null, null, "Maintain head (front) and tail (rear) pointers for O(1) operations.", "When queue becomes empty on pop, reset tail = None too.", "Edge case: inserting into empty queue updates both head and tail."),
      p("9.1 Learning", "Valid Parentheses", "Easy", "valid-parentheses", 20, "Classic stack matching for (), {}, [].", "Push opening brackets; on closing, check stack top matches via dict.", "Return not stack at the end."),
      p("9.1 Learning", "Min Stack", "Medium", "min-stack", 155, "Support getMin() in O(1) time alongside push/pop.", "Store tuples (val, min_so_far) on the stack, or use a second min_stack.", "Tuple (val, min(val, stack[-1][1])) is super clean in Python!"),
      p("9.2 Prefix, Infix, Postfix", "Infix to Postfix Conversion", "Medium", null, null, "Classic operator precedence stack algorithm.", "Operands go to output; operators pop >= precedence from stack; handle '(' and ')'.", "Keep precedence map {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}."),
      p("9.2 Prefix, Infix, Postfix", "Prefix to Infix Conversion", "Medium", null, null, "Scan right-to-left; pop two operands and wrap '(' + op1 + op + op2 + ')'.", "Push operands onto stack; operator pops top two.", "Build string fragments cleanly in a list stack."),
      p("9.2 Prefix, Infix, Postfix", "Prefix to Postfix Conversion", "Medium", null, null, "Scan right-to-left; combine op1 + op2 + operator.", "Same stack flow as Prefix->Infix without parentheses.", "Trace '-A+BC' carefully."),
      p("9.2 Prefix, Infix, Postfix", "Postfix to Prefix Conversion", "Medium", null, null, "Scan left-to-right; pop op2 then op1 -> operator + op1 + op2.", "Notice operand order! First popped is op2, second popped is op1.", "Verify with 'AB+C*' -> '*+ABC'."),
      p("9.2 Prefix, Infix, Postfix", "Postfix to Infix Conversion", "Medium", null, null, "Scan left-to-right; wrap '(' + op1 + operator + op2 + ')'.", "Remember op2 = stack.pop(); op1 = stack.pop().", "Clean 10-line stack loop."),
      p("9.2 Prefix, Infix, Postfix", "Infix to Prefix Conversion", "Medium", null, null, "Reverse infix (flip '(' and ')'), run modified infix->postfix, reverse result.", "Pop strictly higher precedence (handle '^' associativity carefully).", "Great test of all conversion rules."),
      p("9.3 Monotonic Stack/Queue", "Next Greater Element I", "Easy", "next-greater-element-i", 496, "Build NGE map on nums2 using a monotonic decreasing stack.", "Pop while stack[-1] < num and map nge[popped] = num.", "Look up queries in O(1) using nge.get(x, -1)."),
      p("9.3 Monotonic Stack/Queue", "Next Greater Element II (Circular)", "Medium", "next-greater-element-ii", 503, "Simulate circular array by iterating 2 * n - 1 down to 0 with i % n.", "Only push indices onto stack or only assign ans during first/second pass.", "Use res = [-1] * n and loop range(2 * n)."),
      p("9.3 Monotonic Stack/Queue", "Next Smaller Element", "Easy", null, null, "Monotonic increasing stack counterpart to Next Greater Element.", "Pop while stack[-1] >= x.", "Core building block for Histogram and Subarray Minimums!"),
      p("9.3 Monotonic Stack/Queue", "Number of NGEs to the Right", "Medium", null, null, "Compare suffix queries vs Merge Sort / stack thinking.", "Understand why monotonic stack finds nearest NGE, not count of all greater.", "Great conceptual distinction problem."),
      p("9.3 Monotonic Stack/Queue", "Trapping Rain Water", "Hard", "trapping-rain-water", 42, "Two-pointer O(1) space vs prefix/suffix max vs monotonic stack.", "Two pointers: process smaller side since water is bounded by min(leftMax, rightMax).", "Two-pointer solution is 10 lines and O(1) space!"),
      p("9.3 Monotonic Stack/Queue", "Sum of Subarray Minimums", "Medium", "sum-of-subarray-minimums", 907, "Contribution technique: count subarrays where arr[i] is the minimum.", "Use Previous Less (strictly <) and Next Less-or-Equal (<=) to avoid double-counting duplicates!", "ans += arr[i] * left_dist * right_dist; mod 10^9 + 7."),
      p("9.3 Monotonic Stack/Queue", "Asteroid Collision", "Medium", "asteroid-collision", 735, "Simulate right-moving vs left-moving collisions with a stack.", "Collision only occurs when stack[-1] > 0 and cur < 0.", "Use Python's while ... else: loop cleanly when current asteroid survives!"),
      p("9.3 Monotonic Stack/Queue", "Sum of Subarray Ranges", "Medium", "sum-of-subarray-ranges", 2104, "Answer = Sum(Subarray Maximums) - Sum(Subarray Minimums) in O(n).", "Run the #907 contribution trick twice: once for min, once for max.", "O(n) beats O(n^2) brute force cleanly."),
      p("9.3 Monotonic Stack/Queue", "Remove K Digits", "Medium", "remove-k-digits", 402, "Greedy monotonic increasing stack removes larger earlier digits.", "Pop while k > 0 and stack and stack[-1] > digit; trim remaining k from tail.", "Strip leading zeros with .lstrip('0') or '0'."),
      p("9.3 Monotonic Stack/Queue", "Largest Rectangle in Histogram", "Hard", "largest-rectangle-in-histogram", 84, "For each bar, find previous smaller and next smaller boundaries in one pass.", "Append sentinel 0 at end so all bars flush out of the monotonic stack.", "Width = i - stack[-1] - 1 (or i if stack empty)."),
      p("9.3 Monotonic Stack/Queue", "Maximal Rectangle", "Hard", "maximal-rectangle", 85, "Reduce 2D binary matrix row-by-row into Histogram (#84)!", "Update heights[c] = heights[c] + 1 if cell == '1' else 0, then run #84.", "O(rows * cols) total time."),
      p("9.4 Implementation Problems", "Sliding Window Maximum", "Hard", "sliding-window-maximum", 239, "Monotonic decreasing deque stores indices of useful window candidates.", "Pop smaller from back; pop out-of-window from front; front is window max.", "Use collections.deque for O(1) popleft() and pop()."),
      p("9.4 Implementation Problems", "Online Stock Span", "Medium", "online-stock-span", 901, "Monotonic decreasing stack storing (price, span) pairs.", "Pop all pairs with price <= cur_price and accumulate their spans.", "Amortized O(1) per next() call."),
      p("9.4 Implementation Problems", "The Celebrity Problem", "Medium", null, null, "Eliminate non-celebrities in O(n) using two pointers (top & down).", "If knows(a, b): a can't be celeb (a++); else b can't be celeb (b--); verify survivor.", "Zero extra stack space needed with two pointers!"),
      p("9.4 Implementation Problems", "LRU Cache", "Medium", "lru-cache", 146, "Design O(1) get and put using HashMap + Doubly Linked List.", "On get/put hit, move node to MRU front; on capacity overflow, evict LRU tail.", "Also know collections.OrderedDict(move_to_end, popitem(last=False)), and build DLL from scratch!"),
      p("9.4 Implementation Problems", "LFU Cache", "Hard", "lfu-cache", 460, "Track key->node and freq->DLL with min_freq pointer for O(1) eviction.", "On access, move node from freq list f to f+1; increment min_freq if list f empties.", "Use defaultdict(DLL) or OrderedDict per frequency bucket."),
    ],
  },
  {
    id: 10,
    name: "Sliding Window & Two Pointers",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Sliding Window",
    description:
      "12 high-yield window invariants: longest without repeating, max consecutive ones III, K distinct, and minimum window substring.",
    beginnerSummary:
      "Sliding Window maintains a contiguous range [l..r] that grows on the right and shrinks on the left whenever a constraint breaks—turning O(n^2) subarray checks into O(n).",
    realWorldAnalogy:
      "Sliding a magnifying glass across a sentence, expanding and shrinking the frame while keeping at most K unique letters inside.",
    pythonToolkit: [
      "l, r = 0, 0 with for r in range(n):",
      "if vs while shrink trick for max length",
      "AtMost(k) - AtMost(k - 1) for exact k",
      "Counter / defaultdict(int)",
    ],
    pythonStarterCode: `# Template: Longest valid window\ncount = defaultdict(int)\nl = best = 0\nfor r, x in enumerate(nums):\n    count[x] += 1\n    while invalid():\n        count[nums[l]] -= 1\n        l += 1\n    best = max(best, r - l + 1)`,
    problems: [
      p("10.1 Medium Problems", "Longest Substring Without Repeating Characters", "Medium", "longest-substring-without-repeating-characters", 3, "Jump left pointer directly past last seen duplicate index.", "l = max(l, last_seen[ch] + 1) keeps l monotonic in O(n).", "Store last_seen = {} mapping char -> index."),
      p("10.1 Medium Problems", "Max Consecutive Ones III", "Medium", "max-consecutive-ones-iii", 1004, "Reframe as longest subarray containing at most k zeros.", "Track zeros count; shrink left when zeros > k.", "Even cleaner: use `if zeros > k:` instead of `while` to keep window non-shrinking!"),
      p("10.1 Medium Problems", "Fruit Into Baskets", "Medium", "fruit-into-baskets", 904, "Longest subarray with at most 2 distinct integers.", "Use dict `basket`; delete key when count drops to 0.", "del basket[fruits[l]] ensures len(basket) stays accurate."),
      p("10.1 Medium Problems", "Longest Repeating Character Replacement", "Medium", "longest-repeating-character-replacement", 424, "Window is valid iff (window_len - max_freq) <= k.", "No need to decrement max_freq on shrink when tracking max window length!", "Simple 26-char count or dict."),
      p("10.1 Medium Problems", "Binary Subarrays With Sum", "Medium", "binary-subarrays-with-sum", 930, "Use AtMost(goal) - AtMost(goal - 1) for O(1) space without hashmap.", "Edge case: atMost(goal) returns 0 when goal < 0.", "Compare with Prefix Sum HashMap (#560)."),
      p("10.1 Medium Problems", "Count Number of Nice Subarrays", "Medium", "count-number-of-nice-subarrays", 1248, "Transform odd->1, even->0 mentally and apply #930 AtMost(k) - AtMost(k-1).", "Count odds in window; identical code to Binary Subarrays With Sum.", "Use x & 1 or x % 2 to check oddness."),
      p("10.1 Medium Problems", "Number of Substrings Containing All Three Characters", "Medium", "number-of-substrings-containing-all-three-characters", 1358, "For each ending index r, count valid start positions via 1 + min(lastSeen).", "Track last_seen = {'a': -1, 'b': -1, 'c': -1}.", "Once all three >= 0, add 1 + min(last_seen.values())."),
      p("10.1 Medium Problems", "Maximum Points You Can Obtain from Cards", "Medium", "maximum-points-you-can-obtain-from-cards", 1423, "Either slide fixed window of size k across ends, or minimize middle subarray of size n-k.", "Start with sum of first k cards, then swap one left card for one right card k times.", "Clean O(k) time, O(1) space."),
      p("10.2 Hard Problems", "Longest Substring with At Most K Distinct Characters", "Medium", null, null, "Core building block for #992 and #76.", "Expand r, shrink l while len(freq) > k, update max_len.", "Remember to del freq[s[l]] when count reaches 0."),
      p("10.2 Hard Problems", "Subarrays with K Different Integers", "Hard", "subarrays-with-k-different-integers", 992, "Exact(k) = atMost(k) - atMost(k - 1) converts hard problem to medium.", "At each r, valid subarrays ending at r equals (r - l + 1).", "Write one clean atMost(k) helper and call it twice."),
      p("10.2 Hard Problems", "Minimum Window Substring", "Hard", "minimum-window-substring", 76, "Expand until all required chars satisfied, then greedily shrink left for min length.", "Track `formed == required` counts using two dicts (need, window).", "Slice s[best_l : best_r + 1] only at the very end."),
      p("10.2 Hard Problems", "Minimum Window Subsequence", "Hard", null, null, "Forward-match t inside s, then backward-tighten start index.", "Greedy forward pass finds earliest end; backward pass shrinks start.", "Also solvable with DP; two-pointer forward/backward uses O(1) space."),
    ],
  },
  {
    id: 11,
    name: "Heaps (Priority Queues)",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Heaps",
    description:
      "17 problems covering Min/Max Heap implementation, Kth largest/smallest, Merge K Lists, Task Scheduler, and Median Data Stream.",
    beginnerSummary:
      "A Heap lets you insert items in O(log n) and always peek/pop the smallest (or largest) item in O(1)/O(log n). Crucial for Top-K, scheduling, K-way merges, and Dijkstra's algorithm.",
    realWorldAnalogy:
      "An emergency room triage desk—the most urgent patient is always treated next regardless of arrival order.",
    pythonToolkit: [
      "import heapq (min-heap by default)",
      "Negate numbers (-x) for a max-heap",
      "heapq.heapify(arr) in O(n)!",
      "heapq.heappush / heappop / nlargest",
    ],
    pythonStarterCode: `import heapq\n# Kth Largest using min-heap of size k\nh = []\nfor x in nums:\n    heapq.heappush(h, x)\n    if len(h) > k:\n        heapq.heappop(h)\nreturn h[0]`,
    problems: [
      p("11.1 Learning", "Introduction to Priority Queues using Binary Heaps", "Easy", null, null, "Understand complete binary tree array indexing (2i+1, 2i+2, (i-1)//2) and sift-up/down.", "Heapify runs in O(n), push/pop run in O(log n).", "Explore Python's heapq module alongside writing sift_down once."),
      p("11.1 Learning", "Min Heap and Max Heap Implementation", "Medium", null, null, "Implement insert, extractMin/Max, and decreaseKey from scratch.", "Sift-up on insert; swap root with last and sift-down on pop.", "In Python heapq, store -val for max-heap."),
      p("11.1 Learning", "Check if an Array Represents a Min-Heap", "Easy", null, null, "Verify parent <= children for all internal nodes 0 .. n//2 - 1.", "Check left = 2*i + 1 and right = 2*i + 2 against arr[i].", "O(n) check."),
      p("11.1 Learning", "Convert Min Heap to Max Heap", "Medium", null, null, "Apply bottom-up max-heapify from index n//2 - 1 down to 0.", "Ignore original min-heap property and run O(n) buildMaxHeap.", "Proves build-heap takes O(n), not O(n log n)."),
      p("11.2 Medium Problems", "Kth Largest Element in an Array", "Medium", "kth-largest-element-in-an-array", 215, "Maintain a min-heap of size k -> O(n log k) (also learn Quickselect O(n) avg).", "If len(heap) > k, heappop(); top is Kth largest.", "Python heapq.heappushpop(h, x) does push+pop faster when len(h) == k."),
      p("11.2 Medium Problems", "Kth Smallest Element in an Array", "Medium", null, null, "Mirror of #215: maintain a max-heap of size k (using negated values).", "Push -x; pop when len(h) > k; answer is -h[0].", "Watch signs carefully when negating."),
      p("11.2 Medium Problems", "Sort K Sorted (Nearly Sorted) Array", "Medium", null, null, "Each element is at most k away from its target position -> O(n log k).", "Maintain min-heap of size k + 1; pop minimum as window slides.", "Flush remaining heap items at the end."),
      p("11.2 Medium Problems", "Merge M Sorted Arrays", "Medium", null, null, "K-way merge pattern pushing (val, arr_idx, elem_idx) onto min-heap.", "Pop smallest, append to result, push next element from same array.", "Include arr_idx in tuple so ties never compare incompatible types."),
      p("11.2 Medium Problems", "Merge K Sorted Lists", "Hard", "merge-k-sorted-lists", 23, "K-way merge on linked lists in O(N log k).", "Push (node.val, idx, node) for each non-empty list head.", "Include unique `idx` in tuple because ListNode isn't comparable in Python!"),
      p("11.2 Medium Problems", "Replace Elements by Its Rank in Array", "Easy", null, null, "Sort unique values or pop from min-heap to assign 1-based ranks.", "Map sorted unique values to rank 1..m with a dict.", "rank = {v: i + 1 for i, v in enumerate(sorted(set(arr)))}."),
      p("11.2 Medium Problems", "Task Scheduler", "Medium", "task-scheduler", 621, "Always schedule the highest-remaining-frequency available task (max-heap + cooldown queue).", "Or O(n) math formula: (max_freq - 1) * (n + 1) + count_of_max.", "Know both the heap simulation and the math formula."),
      p("11.2 Medium Problems", "Hand of Straights", "Medium", "hand-of-straights", 846, "Sort unique keys or min-heap of counts to greedily form groups of size W.", "Always start next group from the smallest available card.", "Return False if len(hand) % groupSize != 0 upfront."),
      p("11.3 Hard Problems", "Design Twitter", "Medium", "design-twitter", 355, "Combine OOP design + K-way merge over user & followees' recent tweets.", "Store (timestamp, tweetId) per user; merge top 10 using a max-heap.", "Use a decreasing timestamp counter so Python's min-heap acts as most-recent-first!"),
      p("11.3 Hard Problems", "Minimum Cost to Connect Sticks / Ropes", "Medium", null, null, "Huffman-style greedy: always merge the two smallest ropes first.", "Pop two smallest from min-heap, add sum to cost, push sum back.", "Stop when len(heap) == 1."),
      p("11.3 Hard Problems", "Kth Largest Element in a Stream", "Easy", "kth-largest-element-in-a-stream", 703, "Keep a persistent min-heap of size at most k inside the class.", "In add(val), push and pop if len(heap) > k, then return heap[0].", "O(log k) per stream update."),
      p("11.3 Hard Problems", "Maximum Sum Combinations", "Medium", null, null, "Sort both arrays descending; Dijkstra-style max-heap on (i, j) pairs.", "Push (-(A[0]+B[0]), 0, 0); track visited (i, j) set when pushing (i+1, j) and (i, j+1).", "Pop K times for the top K pair sums."),
      p("11.3 Hard Problems", "Find Median from Data Stream", "Hard", "find-median-from-data-stream", 295, "Two balanced heaps: max-heap `small` and min-heap `large`.", "Keep len(small) >= len(large) and difference <= 1; ensure max(small) <= min(large).", "Negate values pushed to `small` since Python heapq is min-only."),
      p("11.3 Hard Problems", "Top K Frequent Elements", "Medium", "top-k-frequent-elements", 347, "Counter + min-heap of size k (O(n log k)) or Bucket Sort (O(n)).", "Bucket sort puts chars/nums into buckets[freq] from n down to 1.", "Counter(nums).most_common(k) is also built in."),
    ],
  },
  {
    id: 12,
    name: "Greedy Algorithms",
    phase: "Phase 2: Core Data Structures & Recursion",
    shortName: "Greedy Algorithms",
    description:
      "16 problems mastering greedy interval scheduling, Jump Game, Candy, Fractional Knapsack, and Job Sequencing.",
    beginnerSummary:
      "Greedy algorithms make the locally best choice at each step (usually after sorting by end time, ratio, or value) and never look back. Always ask: can I prove why a greedy choice is safe?",
    realWorldAnalogy:
      "Packing the most meetings into one conference room by always picking the meeting that finishes earliest.",
    pythonToolkit: [
      "intervals.sort(key=lambda x: x[1])",
      "Sorting by ratio / deadline / start",
      "Running reachability max_reach",
      "Two-pass greedy (left->right, right->left)",
    ],
    pythonStarterCode: `# Classic Activity Selection / Non-overlapping Intervals\nintervals.sort(key=lambda x: x[1])\nend = float('-inf')\ncount = 0\nfor s, e in intervals:\n    if s >= end:\n        count += 1\n        end = e`,
    problems: [
      p("12.1 Easy Problems", "Assign Cookies", "Easy", "assign-cookies", 455, "Sort both arrays and match smallest sufficient cookie to each child.", "Two pointers i, j: advance cookie j until s[j] >= g[i].", "O(n log n + m log m)."),
      p("12.1 Easy Problems", "Fractional Knapsack", "Medium", null, null, "Classic greedy by value-to-weight ratio (unlike 0/1 Knapsack DP!).", "Sort items descending by value / weight; take full item or remaining fraction.", "Use key=lambda x: x.value / x.weight, reverse=True."),
      p("12.1 Easy Problems", "Find Minimum Number of Coins (Canonical)", "Easy", null, null, "Greedy subtraction from largest denomination (note: only valid for canonical coin sets).", "Iterate coins from largest to smallest; take count = rem // c.", "Contrast with DP Coin Change (#322) when coins are arbitrary!"),
      p("12.1 Easy Problems", "Lemonade Change", "Easy", "lemonade-change", 860, "Track $5 and $10 bills; prefer giving $10+$5 over three $5s for $20.", "$5 bills are more flexible, so conserve them whenever possible.", "Simple O(n) simulation with two counters."),
      p("12.1 Easy Problems", "Valid Parenthesis String", "Medium", "valid-parenthesis-string", 678, "Track [low, high] range of possible open '(' counts when '*' can be '(', ')', or ''.", "Clamp low = max(0, low); if high < 0 return False; end with low == 0.", "O(n) time, O(1) space without DP!"),
      p("12.2 Medium / Hard", "N Meetings in One Room", "Easy", null, null, "Foundation of all interval scheduling: sort by END time ascending.", "Pick next meeting whose start > prev_end.", "Tie-break doesn't hurt count; sorting by end frees room earliest."),
      p("12.2 Medium / Hard", "Jump Game", "Medium", "jump-game", 55, "Maintain farthest reachable index max_reach in one pass.", "If i > max_reach, return False; update max_reach = max(max_reach, i + nums[i]).", "O(n) time, O(1) space."),
      p("12.2 Medium / Hard", "Jump Game II", "Medium", "jump-game-ii", 45, "BFS-like level intervals [l, r]: each jump explores farthest from current range.", "When i == cur_end, increment jumps and set cur_end = farthest.", "Loop up to len(nums) - 1 (don't jump from the final index!)."),
      p("12.2 Medium / Hard", "Minimum Number of Platforms Required for Railway", "Medium", null, null, "Sort arrivals and departures independently; sweep-line event counting.", "If arr[i] <= dep[j]: platforms += 1, i += 1; else platforms -= 1, j += 1.", "Track max platforms seen at any moment."),
      p("12.2 Medium / Hard", "Job Sequencing Problem", "Medium", null, null, "Sort jobs by profit descending; schedule each as late as possible <= deadline.", "Use slots array (or DSU for O(n log n)) to find latest free slot <= deadline.", "Great practice for greedy deadline scheduling."),
      p("12.2 Medium / Hard", "Candy", "Hard", "candy", 135, "Two-pass greedy: satisfy left neighbors, then satisfy right neighbors.", "Left->right: if r[i] > r[i-1], c[i] = c[i-1] + 1; right->left: take max.", "Also check Striver's O(1) space slope method!"),
      p("12.2 Medium / Hard", "Shortest Job First (SJF) CPU Scheduling", "Medium", null, null, "Sort burst times ascending to minimize average waiting time.", "Accumulate prefix wait time across sorted jobs.", "Wait time of job i is sum of previous burst times."),
      p("12.2 Medium / Hard", "Page Faults in LRU", "Medium", null, null, "Simulate LRU page replacement tracking cache hits and page faults.", "Use collections.OrderedDict or deque to track recency.", "Increment faults only when page not in cache."),
      p("12.2 Medium / Hard", "Insert Interval", "Medium", "insert-interval", 57, "Three clean phases: before overlap, merge overlap, after overlap.", "While newInterval overlaps, expand [min(start), max(end)].", "Already sorted input -> O(n) time without re-sorting!"),
      p("12.2 Medium / Hard", "Merge Intervals", "Medium", "merge-intervals", 56, "Sort by start; merge if next.start <= cur.end.", "Maintain merged list and compare against merged[-1][1].", "Core interval pattern."),
      p("12.2 Medium / Hard", "Non-overlapping Intervals", "Medium", "non-overlapping-intervals", 435, "Sort by END time; minimum removals = total - max non-overlapping intervals.", "Same greedy choice as N Meetings in One Room!", "Return len(intervals) - kept."),
    ],
  },
  {
    id: 13,
    name: "Binary Trees",
    phase: "Phase 3: Trees, Graphs & Dynamic Programming",
    shortName: "Binary Trees",
    description:
      "39 problems covering recursive/iterative traversals, height/diameter, views, LCA, distance K, Morris traversal, and serialization.",
    beginnerSummary:
      "A Binary Tree is a hierarchical structure where every node has at most two children (left, right). Almost every tree problem is solved by DFS recursion (trusting subtrees to return height/count/LCA) or BFS level-order using deque.",
    realWorldAnalogy:
      "A family tree or company org chart branching downward from a single CEO root.",
    pythonToolkit: [
      "class TreeNode: val, left, right",
      "collections.deque for BFS level order",
      "DFS returning height/bool/sum",
      "defaultdict(list) for vertical order",
    ],
    pythonStarterCode: `from collections import deque\n# Standard Level Order BFS\nq = deque([root]) if root else deque()\nwhile q:\n    for _ in range(len(q)):\n        node = q.popleft()\n        if node.left: q.append(node.left)\n        if node.right: q.append(node.right)`,
    problems: [
      p("13.1 Traversals", "Introduction to Trees", "Easy", null, null, "Understand root, leaf, height, depth, and max nodes at level i (2^(i-1)).", "Memorize tree terminology before writing traversals.", "Max nodes in binary tree of height h is 2^h - 1."),
      p("13.1 Traversals", "Binary Tree Representation in Python", "Easy", null, null, "Define TreeNode(val, left=None, right=None) and wire nodes manually.", "Practice building small 3-level trees for local testing.", "Keep a helper build_tree(level_list) in your scratch file."),
      p("13.1 Traversals", "Binary Tree Traversals Overview", "Easy", null, null, "Contrast DFS orders: Preorder (NLR), Inorder (LNR), Postorder (LRN).", "Remember where 'Root' sits: Pre=first, In=middle, Post=last.", "All run in O(n) time, O(h) recursion stack."),
      p("13.1 Traversals", "Binary Tree Preorder Traversal", "Easy", "binary-tree-preorder-traversal", 144, "Root -> Left -> Right recursively.", "Append node.val before recursing left and right.", "Also know iterative with stack pushing right then left."),
      p("13.1 Traversals", "Binary Tree Inorder Traversal", "Easy", "binary-tree-inorder-traversal", 94, "Left -> Root -> Right; yields sorted order on a BST.", "Recurse left, visit root, recurse right.", "Practice both recursive and iterative stack versions."),
      p("13.1 Traversals", "Binary Tree Postorder Traversal", "Easy", "binary-tree-postorder-traversal", 145, "Left -> Right -> Root; essential for bottom-up tree DP.", "Children finish before parent processes results.", "Iterative shortcut: modified Root->Right->Left reversed!"),
      p("13.1 Traversals", "Binary Tree Level Order Traversal", "Medium", "binary-tree-level-order-traversal", 102, "BFS level-by-level grouping with `for _ in range(len(q)):`.", "Snapshot len(q) at start of each level.", "Use collections.deque for O(1) popleft()."),
      p("13.1 Traversals", "Iterative Preorder Traversal", "Easy", null, null, "Explicit stack simulation: push right child first so left pops first.", "Avoids recursion stack limits on skewed trees.", "Guard `if not root: return []`."),
      p("13.1 Traversals", "Iterative Inorder Traversal", "Easy", null, null, "Walk down left spine pushing nodes; pop, visit, then move cur = cur.right.", "Master this loop—it powers BST Iterator (#173)!", "Loop: while cur or stack: ..."),
      p("13.1 Traversals", "Iterative Postorder using 2 Stacks", "Easy", null, null, "Push Root->Left->Right to stack1 and collect popped items in stack2.", "Popping stack2 yields Left->Right->Root.", "Or simply reverse Root->Right->Left list."),
      p("13.1 Traversals", "Iterative Postorder using 1 Stack", "Hard", null, null, "Track last_visited or peek right child before popping parent.", "Only pop parent when cur.right is None or cur.right == last_visited.", "Great test of stack mastery."),
      p("13.1 Traversals", "Preorder, Inorder, Postorder in One Traversal", "Medium", null, null, "State machine (node, state 1/2/3) simulating recursion frames.", "State 1 -> preorder + push state 2 + left; State 2 -> inorder + push state 3 + right; State 3 -> postorder.", "Cleanly exposes how a CPU executes recursion!"),
      p("13.2 Medium Problems", "Maximum Depth of Binary Tree", "Easy", "maximum-depth-of-binary-tree", 104, "1 + max(height(left), height(right)) post-order pattern.", "Base case: None returns 0.", "Also practice BFS level-count version."),
      p("13.2 Medium Problems", "Balanced Binary Tree", "Easy", "balanced-binary-tree", 110, "Return -1 sentinel upward immediately on imbalance for O(n) instead of O(n^2).", "If lh == -1 or rh == -1 or abs(lh - rh) > 1: return -1.", "Never call height() separately inside every node!"),
      p("13.2 Medium Problems", "Diameter of Binary Tree", "Easy", "diameter-of-binary-tree", 543, "Longest path through any node = lh + rh; track global max while returning 1 + max(lh, rh).", "Diameter counts edges, not nodes.", "Use nonlocal best inside nested dfs(node)."),
      p("13.2 Medium Problems", "Binary Tree Maximum Path Sum", "Hard", "binary-tree-maximum-path-sum", 124, "Same O(n) height pattern, clamping negative subtree gains to max(0, gain).", "At each node, update global best = max(best, node.val + left_gain + right_gain).", "Return node.val + max(left_gain, right_gain) upward."),
      p("13.2 Medium Problems", "Same Tree", "Easy", "same-tree", 100, "Simultaneous dual-tree recursion.", "If not p or not q: return p is q; check val and recurse left & right.", "p is q returns True only when both are None."),
      p("13.2 Medium Problems", "Binary Tree Zigzag Level Order Traversal", "Medium", "binary-tree-zigzag-level-order-traversal", 103, "Standard BFS level order, reversing odd levels (or writing from right).", "Flip left_to_right boolean after each level.", "if not left_to_right: level.reverse()."),
      p("13.2 Medium Problems", "Boundary Traversal of Binary Tree", "Medium", null, null, "Left boundary (top-down, no leaves) + all leaves (DFS) + right boundary (bottom-up, no leaves).", "Always add root first (unless leaf), then three modular helpers.", "Exclude leaf nodes from left and right boundary helpers to avoid duplicates."),
      p("13.2 Medium Problems", "Vertical Order Traversal of Binary Tree", "Hard", "vertical-order-traversal-of-a-binary-tree", 987, "Track (col, row, node.val); sort same-(col, row) nodes by value.", "BFS/DFS storing (col, row, val) in defaultdict(list).", "Sort each column's entries by (row, val)."),
      p("13.2 Medium Problems", "Top View of Binary Tree", "Medium", null, null, "Level-order BFS tracking horizontal distance hd; record FIRST node seen per hd.", "Must use BFS (not naive DFS) so higher-level nodes aren't overwritten by deeper ones!", "Sort by hd or track min_hd..max_hd for O(n)."),
      p("13.2 Medium Problems", "Bottom View of Binary Tree", "Medium", null, null, "Level-order BFS overwriting map[hd] = node.val at every visit.", "Last node at each hd in BFS is the bottom-most visible node.", "Same hd loop as Top View!"),
      p("13.2 Medium Problems", "Binary Tree Right Side View", "Medium", "binary-tree-right-side-view", 199, "BFS last element of each level, OR reverse-preorder DFS (Root->Right->Left).", "In DFS: append node.val when level == len(ans).", "DFS uses only O(h) space."),
      p("13.2 Medium Problems", "Symmetric Tree", "Easy", "symmetric-tree", 101, "Check if left subtree is mirror of right subtree: isMirror(l.left, r.right) & isMirror(l.right, r.left).", "Null checks mirror Same Tree (#100).", "Can also test iteratively with a queue of pairs."),
      p("13.3 Hard Problems", "Root to Node Path in Binary Tree", "Easy", null, null, "Backtracking path search: append node, return True if found, else pop().", "Base case: None returns False; val == target returns True.", "Foundation for LCA and distance-between-nodes."),
      p("13.3 Hard Problems", "Lowest Common Ancestor of a Binary Tree", "Medium", "lowest-common-ancestor-of-a-binary-tree", 236, "Return node immediately if node in (p, q, None); split-return means current node is LCA.", "If both left and right return non-None, current root is the LCA.", "Otherwise bubble up whichever side is non-None."),
      p("13.3 Hard Problems", "Maximum Width of Binary Tree", "Medium", "maximum-width-of-binary-tree", 662, "Assign heap-style indices (2*i, 2*i+1) normalized per level by subtracting first_idx.", "Subtract level_start_idx before computing 2*i to keep indices small.", "Width of level = last_idx - first_idx + 1."),
      p("13.3 Hard Problems", "Children Sum Property in Binary Tree", "Medium", null, null, "Push parent value down if children sum < parent, then update parent on backtrack.", "Top-down ensures children never shrink; bottom-up makes parent = left + right.", "Clever two-phase tree modification."),
      p("13.3 Hard Problems", "All Nodes Distance K in Binary Tree", "Medium", "all-nodes-distance-k-in-binary-tree", 863, "First build parent pointers with BFS/DFS, then run undirected BFS from target for K steps.", "Track visited set so BFS doesn't bounce back and forth between child and parent.", "Stop BFS when distance == k and return queue values."),
      p("13.3 Hard Problems", "Minimum Time Taken to Burn Binary Tree from Node", "Hard", null, null, "Same parent-pointer + multi-directional BFS pattern as Distance K (#863).", "Count BFS rounds where at least one unvisited neighbor catches fire.", "O(n) time and space."),
      p("13.3 Hard Problems", "Count Complete Tree Nodes", "Easy", "count-complete-tree-nodes", 222, "Exploit completeness: if left_height == right_height, count is 2^h - 1 in O(log^2 n).", "Only recurse into subtrees when heights differ.", "Use (1 << h) - 1 for exact integer power of 2."),
      p("13.3 Hard Problems", "Requirements Needed to Construct a Unique Binary Tree", "Easy", null, null, "Understand why Inorder + (Preorder or Postorder) uniquely defines a tree.", "Preorder + Postorder alone is ambiguous unless tree is full.", "Quick theory check before #105 and #106."),
      p("13.3 Hard Problems", "Construct Binary Tree from Preorder and Inorder", "Medium", "construct-binary-tree-from-preorder-and-inorder-traversal", 105, "Preorder gives root; Inorder index map splits left and right subtrees in O(1).", "Build in_idx = {v: i for i, v in enumerate(inorder)} upfront.", "Pass index bounds (l, r) instead of slicing lists to stay O(n)!"),
      p("13.3 Hard Problems", "Construct Binary Tree from Inorder and Postorder", "Medium", "construct-binary-tree-from-inorder-and-postorder-traversal", 106, "Postorder pops roots from the END—so build RIGHT subtree before LEFT!", "Crucial order difference vs #105: recurse right first when consuming postorder backward.", "Reuse the O(1) inorder index map."),
      p("13.3 Hard Problems", "Serialize and Deserialize Binary Tree", "Hard", "serialize-and-deserialize-binary-tree", 297, "Preorder or BFS with '#' markers for None nodes.", "On deserialize, iterate tokens with iter(data.split(',')) cleanly.", "next(tokens) makes recursive deserialization effortless in Python!"),
      p("13.3 Hard Problems", "Morris Preorder Traversal", "Medium", null, null, "Achieve O(1) space traversal using temporary threaded links from inorder predecessor.", "Create thread prev.right = cur before moving left; remove thread on second visit.", "Output cur.val BEFORE moving left (when creating thread)."),
      p("13.3 Hard Problems", "Morris Inorder Traversal", "Medium", null, null, "O(1) space Inorder traversal by threading predecessor.right -> cur.", "Output cur.val when left is None OR when removing existing thread.", "Restores original tree completely before returning."),
      p("13.3 Hard Problems", "Flatten Binary Tree to Linked List", "Medium", "flatten-binary-tree-to-linked-list", 114, "Reverse-postorder (Right->Left->Root) with `prev` pointer, OR Morris O(1) space.", "Morris-style: if cur.left, attach rightmost of cur.left to cur.right, move cur.left to cur.right.", "O(n) time, O(1) space in-place."),
      p("13.3 Hard Problems", "Invert / Mirror Binary Tree", "Easy", "invert-binary-tree", 226, "Swap node.left, node.right = node.right, node.left recursively.", "Works in pre-order or post-order.", "Classic quick check."),
    ],
  },
  {
    id: 14,
    name: "Binary Search Trees",
    phase: "Phase 3: Trees, Graphs & Dynamic Programming",
    shortName: "BST",
    description:
      "16 problems leveraging BST ordering: search, insert, delete, Kth smallest, validate BST, LCA, BST Iterator, and Recover BST.",
    beginnerSummary:
      "A Binary Search Tree adds one golden rule to a Binary Tree: everything in the left subtree is smaller, and everything in the right subtree is larger. That means Inorder traversal is always sorted, and search takes O(h) instead of O(n).",
    realWorldAnalogy:
      "A sorted phone book arranged as a tree—at every page you instantly know whether to go left or right.",
    pythonToolkit: [
      "While loop O(1)-space search",
      "Min/Max bounds (lo, hi) for validation",
      "Controlled iterative inorder stack (BST Iterator)",
      "float('-inf') / float('inf') bounds",
    ],
    pythonStarterCode: `# Validate BST using range bounds\ndef valid(node, lo=float('-inf'), hi=float('inf')):\n    if not node: return True\n    if not (lo < node.val < hi): return False\n    return valid(node.left, lo, node.val) and valid(node.right, node.val, hi)`,
    problems: [
      p("14.1 Concepts", "Introduction to Binary Search Trees", "Easy", null, null, "Understand BST invariant (L < N < R) and sorted inorder property.", "Check strict inequality in sorted array to confirm valid BST inorder.", "Search/insert/delete take O(h) where h = log n for balanced, n for skewed."),
      p("14.1 Concepts", "Search in a Binary Search Tree", "Easy", "search-in-a-binary-search-tree", 700, "Navigate left or right iteratively in O(h) time, O(1) space.", "while root and root.val != val: root = root.left if val < root.val else root.right.", "Clean 3-line loop."),
      p("14.1 Concepts", "Find Min / Max Element in BST", "Easy", null, null, "Walk leftmost spine for min, rightmost spine for max.", "Handle empty tree returning -1/None.", "Base utility for successor and deletion."),
      p("14.2 Practice Problems", "Ceil in a BST", "Easy", null, null, "Find smallest key >= target using BST traversal.", "Whenever node.val >= x, save ans = node.val and go left; else go right.", "O(h) time, O(1) space."),
      p("14.2 Practice Problems", "Floor in a BST", "Easy", null, null, "Find largest key <= target using BST traversal.", "Whenever node.val <= x, save ans = node.val and go right; else go left.", "Mirror of Ceil."),
      p("14.2 Practice Problems", "Insert into a Binary Search Tree", "Medium", "insert-into-a-binary-search-tree", 701, "Walk down to the None leaf slot where val belongs and attach TreeNode(val).", "Iterative loop keeping cur pointer avoids recursion overhead.", "Handle root is None returning TreeNode(val)."),
      p("14.2 Practice Problems", "Delete Node in a BST", "Medium", "delete-node-in-a-bst", 450, "Handle 0, 1, and 2 children: replace 2-child node with inorder successor (or attach right subtree).", "Attach node.right onto rightmost leaf of node.left, then return node.left!", "Or copy min(node.right) and delete recursively."),
      p("14.2 Practice Problems", "Kth Smallest Element in a BST", "Medium", "kth-smallest-element-in-a-bst", 230, "Stop Inorder traversal as soon as counter reaches k (or use Morris for O(1) space).", "Iterative stack inorder lets you return early at the kth pop.", "Also mention augmented subtree-size node for O(h) follow-up."),
      p("14.2 Practice Problems", "Validate Binary Search Tree", "Medium", "validate-binary-search-tree", 98, "Common trap: checking only immediate children fails! Pass (lo, hi) bounds down.", "Root starts with (-inf, +inf); left narrows hi, right narrows lo.", "Strict inequality: lo < node.val < hi."),
      p("14.2 Practice Problems", "Lowest Common Ancestor of a BST", "Medium", "lowest-common-ancestor-of-a-bst", 235, "First node where p and q split onto opposite sides (or one equals root).", "Iterative O(1) space: if both < cur go left; if both > cur go right; else return cur.", "Much faster than general binary tree LCA (#236)!"),
      p("14.2 Practice Problems", "Construct BST from Preorder Traversal", "Medium", "construct-binary-search-tree-from-preorder-traversal", 1008, "Build in O(n) using an upper bound parameter `bound`!", "If idx == n or preorder[idx] > bound: return None; left uses node.val, right uses bound.", "O(n) beats O(n log n) sorting inorder!"),
      p("14.2 Practice Problems", "Inorder Successor / Predecessor in BST", "Medium", null, null, "Find first node > key (successor) without storing full inorder list.", "Same logic as Ceil with strictly > key (and < key for predecessor).", "O(h) time, O(1) space."),
      p("14.2 Practice Problems", "Binary Search Tree Iterator", "Medium", "binary-search-tree-iterator", 173, "Controlled iterative inorder using a stack holding at most O(h) nodes.", "Push all left descendants in __init__ and after popping node.right.", "hasNext() is simply bool(self.stack)."),
      p("14.2 Practice Problems", "Two Sum IV - Input is a BST", "Easy", "two-sum-iv-input-is-a-bst", 653, "Run two BST Iterators (ascending + descending) for O(n) time and O(h) space!", "Reuses #173 iterator pattern forward and backward like sorted-array Two Sum.", "Or simple visited set during DFS."),
      p("14.2 Practice Problems", "Recover Binary Search Tree", "Medium", "recover-binary-search-tree", 99, "Inorder traversal finds 1 adjacent inversion OR 2 separated inversions.", "Track prev, first, middle, last during inorder; swap first and (last or middle).", "Use Morris Inorder for true O(1) space."),
      p("14.2 Practice Problems", "Largest BST in Binary Tree", "Hard", null, null, "Bottom-up post-order returning (size, min_val, max_val) per subtree.", "Valid BST iff left.max < node.val < right.min; else propagate (-inf, +inf) sentinel.", "O(n) single pass."),
    ],
  },
  {
    id: 15,
    name: "Graphs",
    phase: "Phase 3: Trees, Graphs & Dynamic Programming",
    shortName: "Graphs",
    description:
      "54 problems spanning BFS/DFS, grid components, cycle detection, Topological Sort, Dijkstra, Bellman-Ford, Floyd-Warshall, DSU/MST, and Tarjan's Bridges.",
    beginnerSummary:
      "Graphs model arbitrary networks (roads, dependencies, social connections) with vertices and edges. You'll learn BFS (shortest unweighted paths), DFS (components & cycles), Topological Sort (dependency ordering), Dijkstra (weighted paths), and Union-Find (dynamic connectivity).",
    realWorldAnalogy:
      "A city road map or airline flight network—intersections are nodes and roads/flights are edges.",
    pythonToolkit: [
      "adj = [[] for _ in range(n)]",
      "collections.deque for BFS & Kahn's Topo Sort",
      "heapq for Dijkstra & Prim's MST",
      "Disjoint Set Union (find + union by size/rank)",
    ],
    pythonStarterCode: `import heapq\n# Dijkstra Shortest Path Template\ndist = [float('inf')] * n\ndist[src] = 0\npq = [(0, src)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d > dist[u]: continue\n    for v, w in adj[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(pq, (dist[v], v))`,
    problems: [
      p("15.1 Learning", "Graph and Types (Directed, Undirected, Weighted)", "Easy", null, null, "Understand vertices, edges, degree, connected components, and DAGs.", "Sum of degrees in undirected graph = 2 * E.", "Directed graphs have in-degree and out-degree."),
      p("15.1 Learning", "Graph Representation (Adjacency Matrix & List)", "Easy", null, null, "Build adjacency lists `[[] for _ in range(n)]`—never `[[]] * n` in Python!", "Adjacency list uses O(V + E) space vs O(V^2) for matrix.", "Watch out for the Python trap `[[]] * n` which aliases the same inner list!"),
      p("15.1 Learning", "Connected Components Counting", "Easy", null, null, "Outer loop over all nodes 0..n-1 triggering BFS/DFS on unvisited nodes.", "Each unvisited start node discovers one entire connected component.", "Crucial because graphs can be disconnected."),
      p("15.1 Learning", "BFS Traversal of Graph", "Easy", null, null, "Level-by-level queue traversal; mark visited WHEN PUSHING to queue.", "Mark visited before pushing to avoid duplicate queue insertions!", "Use collections.deque([start])."),
      p("15.1 Learning", "DFS Traversal of Graph", "Easy", null, null, "Recursive depth-first exploration with visited set/array.", "Mark visited on entry, iterate neighbors.", "Add sys.setrecursionlimit(10**6) for large graphs up to 10^5 nodes."),
      p("15.1 Learning", "Find If Path Exists in Graph", "Easy", "find-if-path-exists-in-graph", 1971, "Warm-up connectivity check via BFS, DFS, or DSU.", "Return True as soon as destination is reached.", "Great first LeetCode Graph submission."),
      p("15.2 Problems on BFS/DFS", "Number of Provinces", "Medium", "number-of-provinces", 547, "Count connected components in an adjacency matrix.", "Iterate nodes 0..n-1; run DFS whenever node isn't visited.", "Also solvable cleanly with Union-Find."),
      p("15.2 Problems on BFS/DFS", "Number of Islands", "Medium", "number-of-islands", 200, "2D grid connected components in 4 directions.", "When grid[r][c] == '1', increment count and flood-fill to '0'.", "BFS avoids deep Python recursion limits on 300x300 grids."),
      p("15.2 Problems on BFS/DFS", "Flood Fill", "Easy", "flood-fill", 733, "Recolor connected region of matching starting color.", "Early return if image[sr][sc] == color to prevent infinite loop!", "Always guard original_color == new_color."),
      p("15.2 Problems on BFS/DFS", "Rotting Oranges", "Medium", "rotting-oranges", 994, "Multi-source BFS starting with ALL initially rotten oranges in queue.", "Track fresh count; decrement as oranges rot level-by-level.", "Return 0 immediately if fresh == 0."),
      p("15.2 Problems on BFS/DFS", "Detect Cycle in Undirected Graph (BFS)", "Medium", null, null, "Store (node, parent) in queue; seeing a visited neighbor != parent means cycle.", "Loop over all components in case graph is disconnected.", "Undirected edge u-v appears in both lists, so ignore immediate parent."),
      p("15.2 Problems on BFS/DFS", "Detect Cycle in Undirected Graph (DFS)", "Medium", null, null, "Pass parent into dfs(node, parent) to detect back-edges.", "If neighbor visited and neighbor != parent: return True.", "Clean 12-line recursive pattern."),
      p("15.2 Problems on BFS/DFS", "01 Matrix (Nearest 0 Distance)", "Medium", "01-matrix", 542, "Multi-source BFS starting simultaneously from all 0 cells.", "Initialize 1-cells as -1 (unvisited) and push all 0-cells at distance 0.", "Multi-source BFS finds shortest distance to any 0 in O(m * n)."),
      p("15.2 Problems on BFS/DFS", "Surrounded Regions", "Medium", "surrounded-regions", 130, "Reverse thinking: mark 'O's connected to BORDER as safe, flip all remaining 'O's.", "Run BFS/DFS from all 4 borders on 'O' cells -> mark 'S'.", "Post-pass converts 'O'->'X' and 'S'->'O'."),
      p("15.2 Problems on BFS/DFS", "Number of Enclaves", "Medium", "number-of-enclaves", 1020, "Same border flood-fill pattern as Surrounded Regions (#130).", "Eliminate land cells reachable from border, then count remaining 1s.", "sum(row.count(1) for row in grid) after flood-fill."),
      p("15.2 Problems on BFS/DFS", "Word Ladder", "Hard", "word-ladder", 127, "Shortest transformation sequence = unweighted BFS over word mutations.", "Try changing each char position to 'a'..'z' and check wordSet.", "Remove word from wordSet immediately when queued to prevent revisiting."),
      p("15.2 Problems on BFS/DFS", "Word Ladder II", "Hard", "word-ladder-ii", 126, "BFS shortest level distances + backward DFS from endWord to reconstruct paths.", "Pruning by BFS level distance keeps memory from exploding.", "Hard interview favorite—use bidirectional or backward DFS reconstruction."),
      p("15.2 Problems on BFS/DFS", "Number of Distinct Islands", "Medium", null, null, "Encode island shape relative to its starting cell (r - r0, c - c0).", "Store tuple of relative coordinates in a set to count unique shapes.", "Tuples of tuples are hashable in Python sets!"),
      p("15.2 Problems on BFS/DFS", "Is Graph Bipartite?", "Medium", "is-graph-bipartite", 785, "2-colorability check via BFS/DFS (equivalent to no odd-length cycles).", "Color start 0; neighbors must get `1 - color[u]`; conflict -> False.", "Check every uncolored component."),
      p("15.2 Problems on BFS/DFS", "Detect Cycle in Directed Graph (DFS)", "Medium", null, null, "Track TWO states: visited and path_visited (current recursion stack).", "Undirected parent check DOES NOT work on directed graphs—use path_visited!", "Clear path_visited[u] = 0 when backtracking."),
      p("15.3 Topo Sort & Problems", "Topological Sort (DFS)", "Medium", null, null, "Linear ordering of DAG where every edge u->v has u before v.", "Push u to stack AFTER visiting all its neighbors; reverse stack at end.", "Only valid on Directed Acyclic Graphs (DAGs)."),
      p("15.3 Topo Sort & Problems", "Kahn's Algorithm (Topological Sort BFS)", "Medium", null, null, "Compute indegree[]; enqueue 0-indegree nodes; decrement neighbors as you pop.", "If popped count < V, the graph contains a cycle!", "Kahn's handles both Topo Sort and Directed Cycle Detection cleanly."),
      p("15.3 Topo Sort & Problems", "Cycle Detection in Directed Graph (BFS / Kahn's)", "Medium", null, null, "Direct application of Kahn's Algorithm: cycle exists iff topo_count != V.", "No recursion stack needed.", "Cleanest iterative directed cycle check."),
      p("15.3 Topo Sort & Problems", "Course Schedule", "Medium", "course-schedule", 207, "Check if prerequisites form a DAG using Kahn's or DFS 3-color.", "Edge b -> a means take b before a.", "Return taken == numCourses."),
      p("15.3 Topo Sort & Problems", "Course Schedule II", "Medium", "course-schedule-ii", 210, "Return the actual topological order produced by Kahn's algorithm.", "Return order if len(order) == numCourses else [].", "Same code as #207 storing the popped sequence."),
      p("15.3 Topo Sort & Problems", "Find Eventual Safe States", "Medium", "find-eventual-safe-states", 802, "Reverse all edges and run Kahn's from terminal nodes (outdegree 0)!", "Or DFS: nodes not part of or leading to a cycle are safe.", "Reverse-graph Kahn's automatically collects safe nodes cleanly."),
      p("15.3 Topo Sort & Problems", "Alien Dictionary", "Hard", null, null, "Compare adjacent words to extract first differing char edge c1 -> c2, then Topo Sort.", "Edge case: prefix longer before shorter (['abc', 'ab']) is invalid -> return ''.", "Only compare the FIRST mismatching character between adjacent words."),
      p("15.4 Shortest Path Algorithms", "Shortest Path in Undirected Graph with Unit Weights", "Medium", null, null, "Standard BFS starting at src computes shortest distances in O(V + E).", "Initialize dist = [inf] * n; relax dist[v] = dist[u] + 1 if smaller.", "First reach in unweighted BFS is guaranteed shortest."),
      p("15.4 Shortest Path Algorithms", "Shortest Path in Directed Acyclic Graph (DAG)", "Medium", null, null, "Compute Topological order, then relax edges in topo order in O(V + E)!", "Faster than Dijkstra for DAGs and handles negative edge weights too.", "Skip nodes whose dist[u] == inf."),
      p("15.4 Shortest Path Algorithms", "Dijkstra's Algorithm (Priority Queue)", "Medium", null, null, "Single-source shortest paths with non-negative weights in O(E log V).", "Pop (d, u); skip stale heap entries via `if d > dist[u]: continue`.", "Fails with negative edge weights!"),
      p("15.4 Shortest Path Algorithms", "Why Priority Queue over Queue in Dijkstra", "Easy", null, null, "Understand how greedy min-extraction prevents cascading redundant relaxations.", "Plain queue works only when weights are uniform; PQ guarantees finalized distances.", "Important interview theory question."),
      p("15.4 Shortest Path Algorithms", "Shortest Path in Binary Matrix", "Medium", "shortest-path-in-binary-matrix", 1091, "8-directional unweighted BFS from (0, 0) to (n-1, n-1).", "Check grid[0][0] == 0 and grid[n-1][n-1] == 0 first.", "Return -1 if unreachable."),
      p("15.4 Shortest Path Algorithms", "Path With Minimum Effort", "Medium", "path-with-minimum-effort", 1631, "Dijkstra minimizing max absolute height difference along path.", "new_effort = max(cur_effort, abs(h[nr][nc] - h[r][c])).", "Return immediately when target (m-1, n-1) is popped from min-heap!"),
      p("15.4 Shortest Path Algorithms", "Cheapest Flights Within K Stops", "Medium", "cheapest-flights-within-k-stops", 787, "BFS with level/stop bound (or Bellman-Ford K+1 iterations) instead of plain Dijkstra.", "Standard Dijkstra fails because a cheaper path might exceed K stops!", "Bellman-Ford copy-of-dist array for k + 1 rounds is 8 lines and bug-free."),
      p("15.4 Shortest Path Algorithms", "Network Delay Time", "Medium", "network-delay-time", 743, "Textbook Dijkstra from node k; answer is max(dist[1..n]).", "Return -1 if any node remains at float('inf').", "Great template validation problem."),
      p("15.4 Shortest Path Algorithms", "Number of Ways to Arrive at Destination", "Medium", "number-of-ways-to-arrive-at-destination", 1976, "Maintain both dist[] and ways[] during Dijkstra.", "Strict improvement resets ways[v] = ways[u]; tie adds ways[v] = (ways[v] + ways[u]) % MOD.", "Watch out for MOD = 10**9 + 7."),
      p("15.4 Shortest Path Algorithms", "Minimum Multiplications to Reach End", "Medium", null, null, "BFS over states 0..99999 where edges are (node * arr[i]) % 100000.", "Implicit graph BFS—no adjacency list needed.", "Early exit on target == start -> 0."),
      p("15.4 Shortest Path Algorithms", "Bellman-Ford Algorithm", "Medium", null, null, "Relax all E edges V - 1 times; handles negative weights & detects negative cycles.", "If any edge still relaxes on the V-th pass, a negative cycle exists.", "O(V * E) time."),
      p("15.4 Shortest Path Algorithms", "Floyd-Warshall Algorithm", "Medium", null, null, "All-pairs shortest paths via DP over intermediate node k in O(V^3).", "Loop order MUST be k (outer), then i, then j!", "dist[i][i] < 0 after completion signals a negative cycle."),
      p("15.4 Shortest Path Algorithms", "Find City With Smallest Number of Neighbors at Threshold", "Medium", "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance", 1334, "Apply Floyd-Warshall (n <= 100) and count reachable cities <= threshold.", "Tie-break by returning the largest city index.", "Can also run n Dijkstras."),
      p("15.5 MST & Disjoint Set", "Minimum Spanning Tree Theory", "Easy", null, null, "Tree connecting all V vertices with V - 1 edges and minimum total edge weight.", "Prim's grows a single tree; Kruskal's sorts edges + uses Union-Find.", "Know when Prim's vs Kruskal's shines."),
      p("15.5 MST & Disjoint Set", "Prim's Algorithm (MST)", "Medium", null, null, "Min-heap of (weight, node) greedily attaching cheapest unvisited vertex.", "Skip visited nodes when popped from heap.", "Sum weights of added edges."),
      p("15.5 MST & Disjoint Set", "Disjoint Set Union (Union by Rank & Size)", "Medium", null, null, "Near-O(1) amortized connectivity with path compression + union by size/rank.", "Write clean DSU class with find(x) and union(u, v) -> bool.", "One of the most reusable classes in DSA!"),
      p("15.5 MST & Disjoint Set", "Kruskal's Algorithm (MST)", "Medium", null, null, "Sort all edges by weight, then union endpoints if in different components.", "O(E log E) time.", "Uses your DSU class directly."),
      p("15.5 MST & Disjoint Set", "Number of Operations to Make Network Connected", "Medium", "number-of-operations-to-make-network-connected", 1319, "Need at least n - 1 total edges; min cables = (connected_components - 1).", "Use DSU to count components in one pass over connections.", "Return -1 immediately if len(connections) < n - 1."),
      p("15.5 MST & Disjoint Set", "Most Stones Removed with Same Row or Column", "Medium", "most-stones-removed-with-same-row-or-column", 947, "Treat each row and offset column (c + max_row + 1) as DSU nodes.", "Answer = total_stones - number_of_connected_components.", "Union row node with col node for each stone!"),
      p("15.5 MST & Disjoint Set", "Accounts Merge", "Medium", "accounts-merge", 721, "Map each email to its first seen account index; union overlapping accounts in DSU.", "Group emails by find(account_idx) and sort each account's email list.", "Classic DSU string-grouping problem."),
      p("15.5 MST & Disjoint Set", "Number of Islands II (Online Queries)", "Hard", "number-of-islands-ii", 305, "Dynamic connectivity as land cells appear one by one -> DSU!", "Increment count on new land, decrement on each successful union with 4 neighbors.", "Ignore duplicate land queries using a visited set."),
      p("15.5 MST & Disjoint Set", "Making A Large Island", "Hard", "making-a-large-island", 827, "DSU by size on initial 1s, then test flipping each 0 by summing distinct neighbor components.", "Collect neighbor root IDs in a set so the same island isn't counted twice!", "Edge case: grid has no 0s -> answer is n * n."),
      p("15.5 MST & Disjoint Set", "Swim in Rising Water", "Hard", "swim-in-rising-water", 778, "Dijkstra minimizing max cell elevation along path (or DSU / Binary Search).", "Same Dijkstra template as Path With Minimum Effort (#1631)!", "Return time when (n-1, n-1) is reached."),
      p("15.5 MST & Disjoint Set", "Redundant Connection", "Medium", "redundant-connection", 684, "First edge whose endpoints already share a DSU root closes the cycle.", "Return edge immediately when union(u, v) returns False.", "Clean 10-line DSU application."),
      p("15.6 Other Algorithms", "Bridges in Graph (Tarjan's Algorithm)", "Hard", "critical-connections-in-a-network", 1192, "Track discovery time tin[] and lowest reachable time low[] in DFS.", "Edge (u, v) is a bridge iff low[v] > tin[u].", "Remember to ignore immediate parent edge in undirected DFS!"),
      p("15.6 Other Algorithms", "Articulation Point in Graph", "Hard", null, null, "Vertex whose removal disconnects graph: low[v] >= tin[u] (plus root child > 1 check).", "Root is an articulation point iff it has >= 2 independent DFS children.", "Use low[u] = min(low[u], tin[v]) on back-edges (not low[v]!)."),
      p("15.6 Other Algorithms", "Kosaraju's Algorithm (Strongly Connected Components)", "Hard", null, null, "Finish-time DFS stack -> transpose graph -> DFS in reverse finish order.", "Each DFS on the transposed graph reveals one Strongly Connected Component.", "O(V + E) total time."),
    ],
  },
  {
    id: 16,
    name: "Dynamic Programming",
    phase: "Phase 3: Trees, Graphs & Dynamic Programming",
    shortName: "Dynamic Programming",
    description:
      "56 problems systematically building from Memoization to Tabulation & Space Optimization across 1D, Grids, Subsequences, Strings, Stocks, LIS, and Partition DP.",
    beginnerSummary:
      "Dynamic Programming is simply Recursion + Caching overlapping subproblems! Striver teaches every single DP problem in 4 steps: 1) Express as indices, 2) Try all choices, 3) Memoize with @lru_cache/dp, 4) Convert to bottom-up Tabulation & Space Optimization.",
    realWorldAnalogy:
      "Writing down the answer to a sub-calculation on a sticky note so you never recompute it again.",
    pythonToolkit: [
      "@functools.lru_cache(None) for instant memoization",
      "1D & 2D DP tables [[0] * m for _ in range(n)]",
      "Rolling prev / cur 1D space optimization",
      "bisect_left for O(n log n) LIS",
    ],
    pythonStarterCode: `from functools import lru_cache\n\n# Step 1: Memoize cleanly in Python\n@lru_cache(None)\ndef solve(i, cap):\n    if i < 0: return 0\n    not_take = solve(i - 1, cap)\n    take = val[i] + solve(i - 1, cap - wt[i]) if wt[i] <= cap else 0\n    return max(not_take, take)`,
    problems: [
      p("16.1 Introduction", "Introduction to DP (Memoization vs Tabulation)", "Easy", null, null, "Compare top-down memoization, bottom-up tabulation, and O(1) space optimization on Fibonacci.", "Notice overlapping subproblems in recursion tree.", "In Python, @lru_cache(None) memoizes any recursive function with hashable args!"),
      p("16.2 1D DP", "Climbing Stairs", "Easy", "climbing-stairs", 70, "First 1D DP recurrence: dp[i] = dp[i-1] + dp[i-2].", "Optimize to two variables prev2, prev1 = prev1, prev2 + prev1.", "Same recurrence as Fibonacci."),
      p("16.2 1D DP", "Frog Jump (1 or 2 steps)", "Easy", null, null, "Transition from counting ways to minimizing energy cost.", "dp[i] = min(dp[i-1] + abs(h[i]-h[i-1]), dp[i-2] + abs(h[i]-h[i-2])).", "Space-optimize to two variables."),
      p("16.2 1D DP", "Frog Jump with K Distances", "Medium", null, null, "Generalize 2-step jump to a loop over j in 1..k.", "dp[i] = min(dp[i-j] + abs(h[i]-h[i-j])) for valid i-j >= 0.", "O(n * k) time."),
      p("16.2 1D DP", "House Robber (Max Sum Non-Adjacent)", "Medium", "house-robber", 198, "Pick / Not-Pick 1D DP: rob[i] = max(nums[i] + dp[i-2], dp[i-1]).", "Maintain prev2, prev1 in O(1) space.", "Cornerstone 1D transition."),
      p("16.2 1D DP", "House Robber II (Circular)", "Medium", "house-robber-ii", 213, "Cannot rob both index 0 and n-1: return max(rob(nums[:-1]), rob(nums[1:])).", "Reuse House Robber (#198) helper twice.", "Handle len(nums) == 1 as base edge case!"),
      p("16.3 2D/3D Grids DP", "Ninja's Training", "Medium", null, null, "First 2D state dp[day][last_activity]: choose best task != last.", "4 states for last (0, 1, 2, 3=none); space-optimize to 1D array of size 4.", "Bridges 1D DP to 2D state transitions."),
      p("16.3 2D/3D Grids DP", "Unique Paths", "Medium", "unique-paths", 62, "2D grid counting: dp[r][c] = dp[r-1][c] + dp[r][c-1].", "Space-optimize to single row of size n.", "Also solvable in O(min(m, n)) via math.comb(m + n - 2, m - 1)."),
      p("16.3 2D/3D Grids DP", "Unique Paths II (With Obstacles)", "Medium", "unique-paths-ii", 63, "Set dp[r][c] = 0 whenever obstacleGrid[r][c] == 1.", "Check start (0, 0) and end (m-1, n-1) for obstacles first.", "Rolling row DP handles obstacles cleanly."),
      p("16.3 2D/3D Grids DP", "Minimum Path Sum in Grid", "Medium", "minimum-path-sum", 64, "Min-cost grid transition: grid[r][c] + min(up, left).", "Initialize top row and left col boundaries to inf outside grid.", "Rolling 1D row uses O(n) space."),
      p("16.3 2D/3D Grids DP", "Triangle (Fixed Start, Variable End)", "Medium", "triangle", 120, "Bottom-up from last row to row 0 avoids boundary checks!", "dp[j] = tri[i][j] + min(dp[j], dp[j+1]) starting from bottom row.", "Runs in O(n) space."),
      p("16.3 2D/3D Grids DP", "Minimum Falling Path Sum", "Medium", "minimum-falling-path-sum", 931, "Variable start, variable end: transition from (r-1, c-1), (r-1, c), (r-1, c+1).", "Guard c-1 >= 0 and c+1 < n.", "Answer is min(dp) on last row."),
      p("16.3 2D/3D Grids DP", "Cherry Pickup II (3D DP)", "Hard", "cherry-pickup-ii", 1463, "Two robots move simultaneously down row r: state is (r, c1, c2).", "Loop 9 transitions (dc1 in -1..1, dc2 in -1..1); add cell once if c1 == c2.", "Space-optimize from 3D to 2D grid [c1][c2]!"),
      p("16.4 DP on Subsequences", "Subset Sum Equals to Target", "Medium", null, null, "Boolean 2D DP: dp[i][t] = dp[i-1][t] or dp[i-1][t - arr[i]].", "Base: t == 0 is always True.", "1D boolean row iterates target backward from target down to arr[i]."),
      p("16.4 DP on Subsequences", "Partition Equal Subset Sum", "Medium", "partition-equal-subset-sum", 416, "If total sum is odd -> False; else solve Subset Sum for target = total // 2.", "Reuse Subset Sum directly.", "In Python, a bitmask integer `dp = 1; dp |= dp << x` checks subset sum super fast!"),
      p("16.4 DP on Subsequences", "Partition Array Into Two Arrays to Minimize Sum Difference", "Hard", "partition-array-into-two-arrays-to-minimize-sum-difference", 2035, "Non-negative version uses last row of Subset Sum DP; arbitrary ints use Meet-in-the-Middle.", "For non-negative: check all reachable s1 in last DP row and minimize |total - 2*s1|.", "For negative ints (#2035): split n/2 + n/2 + bisect_left."),
      p("16.4 DP on Subsequences", "Count Subsets with Sum K", "Medium", null, null, "Replace `or` in Subset Sum with `+`! Watch out for 0s in array.", "Base case at index 0: if target == 0 and arr[0] == 0 return 2!", "Never stop early at target == 0 when array may contain zeros."),
      p("16.4 DP on Subsequences", "Count Partitions with Given Difference", "Medium", null, null, "S1 - S2 = D and S1 + S2 = total -> S1 = (total - D) // 2.", "If total - D < 0 or (total - D) % 2 == 1 return 0; else Count Subsets.", "Direct reduction to Count Subsets with Sum K."),
      p("16.4 DP on Subsequences", "0/1 Knapsack", "Medium", null, null, "Canonical take/not-take capacity DP: max(not_take, val[i] + dp[i-1][w - wt[i]]).", "1D space optimization loops capacity BACKWARD from W down to wt[i].", "Backward loop prevents reusing the same item multiple times."),
      p("16.4 DP on Subsequences", "Coin Change (Minimum Coins)", "Medium", "coin-change", 322, "Unbounded knapsack: stay on same index i when taking coin.", "In 1D DP, loop target FORWARD from coin up to amount.", "Initialize dp with float('inf'), dp[0] = 0."),
      p("16.4 DP on Subsequences", "Target Sum", "Medium", "target-sum", 494, "Assign +/- signs = partitioning into two subsets with difference == target!", "Identical reduction to Count Partitions with Given Difference.", "Reduces 2^n sign choices to clean positive subset count."),
      p("16.4 DP on Subsequences", "Coin Change II (Number of Ways)", "Medium", "coin-change-ii", 518, "Loop coins OUTER and amount INNER to count combinations (not permutations).", "dp[amt] += dp[amt - coin] for amt in range(coin, amount + 1).", "Outer coin loop avoids counting 1+2 and 2+1 separately."),
      p("16.4 DP on Subsequences", "Unbounded Knapsack", "Medium", null, null, "Infinite supply of each item: stay on index i on take, forward loop in 1D.", "dp[w] = max(dp[w], val[i] + dp[w - wt[i]]).", "Mirror of Coin Change."),
      p("16.4 DP on Subsequences", "Rod Cutting Problem", "Medium", null, null, "Equivalent to Unbounded Knapsack with rod length N and piece lengths 1..N.", "Piece length = idx + 1, value = price[idx].", "Identical 1D forward loop."),
      p("16.5 DP on Strings", "Longest Common Subsequence (LCS)", "Medium", "longest-common-subsequence", 1143, "Cornerstone string DP: match -> 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1]).", "Shift indices by +1 in tabulation so index 0 represents empty prefix.", "Space-optimize with prev and cur rows."),
      p("16.5 DP on Strings", "Print Longest Common Subsequence", "Medium", null, null, "Walk backward through the filled 2D LCS DP table from (m, n) to (0, 0).", "If s1[i-1] == s2[j-1], append char and move diagonally; else move toward larger neighbor.", "Reverse collected chars at the end."),
      p("16.5 DP on Strings", "Longest Common Substring", "Medium", null, null, "Substring requires contiguity: on mismatch, set dp[i][j] = 0 instead of max!", "Track global ans = max(ans, dp[i][j]) across the table.", "1D rolling array needs backward j loop if using single row."),
      p("16.5 DP on Strings", "Longest Palindromic Subsequence", "Medium", "longest-palindromic-subsequence", 516, "Simply LCS(s, s[::-1])!", "Reversing string reduces palindrome subsequence to LCS (#1143).", "Clean 1-line reduction."),
      p("16.5 DP on Strings", "Minimum Insertion Steps to Make String Palindrome", "Hard", "minimum-insertion-steps-to-make-a-string-palindrome", 1312, "Keep the Longest Palindromic Subsequence intact; insert partners for the rest.", "Answer = len(s) - LPS(s).", "Uses #516 directly."),
      p("16.5 DP on Strings", "Delete Operation for Two Strings", "Medium", "delete-operation-for-two-strings", 583, "Delete non-LCS chars from both strings: m + n - 2 * LCS(s1, s2).", "Or count insertions + deletions to convert s1 -> s2.", "Direct LCS corollary."),
      p("16.5 DP on Strings", "Shortest Common Supersequence", "Hard", "shortest-common-supersequence", 1092, "Length is m + n - LCS; reconstruct by walking the LCS table backward!", "Include mismatched chars as you step toward larger neighbor, then flush remaining prefix.", "Reverse final string."),
      p("16.5 DP on Strings", "Distinct Subsequences", "Hard", "distinct-subsequences", 115, "If s[i-1] == t[j-1]: dp[i-1][j-1] + dp[i-1][j]; else dp[i-1][j].", "Base: empty t matches 1 way; empty s with non-empty t matches 0 ways.", "1D array updates j BACKWARD from m down to 1."),
      p("16.5 DP on Strings", "Edit Distance", "Medium", "edit-distance", 72, "Match -> dp[i-1][j-1]; Mismatch -> 1 + min(insert, delete, replace).", "Base cases: dp[i][0] = i, dp[0][j] = j.", "Classic string transformation DP."),
      p("16.5 DP on Strings", "Wildcard Matching", "Hard", "wildcard-matching", 44, "'?' matches 1 char; '*' matches 0 chars (dp[i-1][j]) OR >=1 chars (dp[i][j-1]).", "Base case: empty string matches pattern prefix consisting only of '*'.", "Watch 1-indexed DP table initialization carefully."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock", "Easy", "best-time-to-buy-and-sell-stock", 121, "1 transaction: track running min price.", "O(n) time, O(1) space.", "Baseline for the Stock DP family."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock II", "Medium", "best-time-to-buy-and-sell-stock-ii", 122, "Unlimited transactions: state (idx, can_buy) or greedy sum of positive rises.", "DP generalizes to Cooldown and Fee; greedy sum(max(0, p[i]-p[i-1])) works here.", "Practice the 2-state DP (buy, not_buy) so #309 and #714 become trivial."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock III", "Hard", "best-time-to-buy-and-sell-stock-iii", 123, "At most 2 transactions: state (idx, buy, cap) or 4 state variables!", "cap decrements only on sell (or buy).", "O(1) space using 4 variables: buy1, sell1, buy2, sell2."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock IV", "Hard", "best-time-to-buy-and-sell-stock-iv", 188, "Generalize Stock III to at most k transactions.", "If k >= n // 2, reduce to unlimited transactions (#122).", "2D/1D space-optimized table [buy][cap]."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock with Cooldown", "Medium", "best-time-to-buy-and-sell-stock-with-cooldown", 309, "After selling at day i, jump to i + 2 instead of i + 1!", "Tabulate backward from n-1 to 0 with dp[n+1] padding.", "Tiny 1-line change from #122."),
      p("16.6 DP on Stocks", "Best Time to Buy and Sell Stock with Transaction Fee", "Medium", "best-time-to-buy-and-sell-stock-with-transaction-fee", 714, "Subtract `fee` once per transaction (either on sell or on buy).", "Reuse the 2-variable (ahead_buy, ahead_not_buy) DP from #122.", "Clean O(1) space."),
      p("16.7 DP on LIS", "Longest Increasing Subsequence (O(n^2) & O(n log n))", "Medium", "longest-increasing-subsequence", 300, "Learn both dp[i] = max(dp[j] + 1) and Patience Sorting + bisect_left!", "In O(n log n), replace first tails[idx] >= x via bisect_left(tails, x).", "Note: `tails` gives exact length, not the LIS elements themselves."),
      p("16.7 DP on LIS", "Print Longest Increasing Subsequence", "Medium", null, null, "Maintain parent[] array during O(n^2) LIS DP to backtrack the sequence.", "Update parent[i] = j whenever dp[j] + 1 > dp[i].", "Walk parent pointers backward from argmax(dp)."),
      p("16.7 DP on LIS", "Longest Increasing Subsequence (Binary Search Focus)", "Medium", null, null, "Master bisect_left strictly increasing vs bisect_right non-decreasing.", "Strictly increasing -> bisect_left; non-decreasing -> bisect_right.", "O(n log n) time."),
      p("16.7 DP on LIS", "Largest Divisible Subset", "Medium", "largest-divisible-subset", 368, "Sort nums first! Then condition becomes nums[i] % nums[j] == 0 (same as LIS).", "Sorting guarantees transitivity: if c % b == 0 and b % a == 0, then c % a == 0.", "Reconstruct subset using parent[] array."),
      p("16.7 DP on LIS", "Longest String Chain", "Medium", "longest-string-chain", 1048, "Sort words by length; check each word with one character deleted in a dict!", "dp[word] = max(dp.get(word[:i] + word[i+1:], 0) + 1) for all i.", "Dict lookup avoids O(n^2) pair comparisons!"),
      p("16.7 DP on LIS", "Longest Bitonic Subsequence", "Medium", null, null, "Compute LIS from left (dp1) and LIS from right (dp2), combine dp1[i] + dp2[i] - 1.", "Check if strictly increasing/decreasing alone is allowed per problem constraint.", "Clean two-pass LIS."),
      p("16.7 DP on LIS", "Number of Longest Increasing Subsequences", "Medium", "number-of-longest-increasing-subsequence", 673, "Track both length[i] and count[i] in O(n^2) LIS loop.", "If length[j] + 1 > length[i]: reset count[i] = count[j]; if ==: add count[j].", "Sum count[i] for all i with length[i] == max_len."),
      p("16.8 MCM / Partition DP", "Matrix Chain Multiplication", "Hard", null, null, "Template for all interval/partition DP: try every split k in [i..j-1].", "Base case i == j -> 0; cost = arr[i-1]*arr[k]*arr[j] + f(i, k) + f(k+1, j).", "Tabulate i from n-1 down to 1, j from i+1 up to n-1."),
      p("16.8 MCM / Partition DP", "Matrix Chain Multiplication (Bottom-Up Tabulation)", "Hard", null, null, "Convert recursive MCM into iterative interval-length DP.", "Ensure smaller intervals [i..k] and [k+1..j] are already computed.", "Verify with small 4-matrix example."),
      p("16.8 MCM / Partition DP", "Minimum Cost to Cut a Stick", "Hard", "minimum-cost-to-cut-a-stick", 1547, "Pad cuts with [0, n] and sort! Cost of interval (i, j) is cuts[j] - cuts[i].", "Recurse on cuts indices (i, j) where split k in [i+1 .. j-1].", "Sorting cuts makes subproblems completely independent!"),
      p("16.8 MCM / Partition DP", "Burst Balloons", "Hard", "burst-balloons", 312, "Think INVERSELY: pick which balloon k bursts LAST in range [i..j]!", "If k is last, neighbors are nums[i-1] and nums[j+1]—subproblems become independent!", "Pad nums with [1] + nums + [1]."),
      p("16.8 MCM / Partition DP", "Evaluate Boolean Expression to True", "Hard", null, null, "Partition at operators (&, |, ^) tracking ways for BOTH True and False.", "State (i, j, is_true) counts ways to evaluate subexpression to T/F.", "XOR needs both T^F and F^T combinations!"),
      p("16.8 MCM / Partition DP", "Palindrome Partitioning II (Min Cuts)", "Hard", "palindrome-partitioning-ii", 132, "Front partition DP: dp[i] = min(1 + dp[j + 1]) for all palindromic s[i..j].", "Subtract 1 at the end (no cut needed after final char).", "Precompute is_pal[i][j] or expand around centers to stay O(n^2)."),
      p("16.8 MCM / Partition DP", "Partition Array for Maximum Sum", "Medium", "partition-array-for-maximum-sum", 1043, "Front partition DP trying block lengths 1..k from index i.", "Keep running max_val inside block [i..j] -> cost = length * max_val + dp[j+1].", "O(n * k) time, O(n) space."),
      p("16.9 DP on Squares", "Maximum Rectangle Area with All 1s", "Hard", "maximal-rectangle", 85, "Row-by-row histogram heights + Largest Rectangle in Histogram (#84).", "Reset height to 0 on '0', else increment by 1.", "Connects DP state compression with Monotonic Stack."),
      p("16.9 DP on Squares", "Count Square Submatrices with All Ones", "Medium", "count-square-submatrices-with-all-ones", 1277, "dp[r][c] = 1 + min(up, left, top-left) when matrix[r][c] == 1.", "dp[r][c] equals the count of squares whose bottom-right corner is (r, c).", "Sum every cell in dp table."),
    ],
  },
  {
    id: 17,
    name: "Tries",
    phase: "Phase 4: Tries & Advanced Strings",
    shortName: "Tries",
    description:
      "7 problems mastering Prefix Trees (Insert, Search, Counts) and Bitwise Tries for Maximum XOR queries.",
    beginnerSummary:
      "A Trie (Prefix Tree) stores strings character-by-character along tree edges, enabling O(word_length) prefix lookups and autocomplete. Bitwise Tries store 32-bit integers bit-by-bit to solve Maximum XOR in O(32) per query.",
    realWorldAnalogy:
      "Autocomplete in a search bar—each typed letter narrows down a shared prefix branch.",
    pythonToolkit: [
      "TrieNode with children = {} dict",
      "is_end / count_end / count_prefix",
      "31-bit MSB-to-LSB bitwise Trie",
      "Offline query sorting for #1707",
    ],
    pythonStarterCode: `class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.end = False\n\n# Insert word\ncur = root\nfor ch in word:\n    cur = cur.children.setdefault(ch, TrieNode())\ncur.end = True`,
    problems: [
      p("17.1 Theory", "Implement Trie (Prefix Tree)", "Medium", "implement-trie-prefix-tree", 208, "Implement insert, search, and startsWith using nested dicts or TrieNode.", "Dict children={} is cleaner and faster in Python than 26-element arrays.", "Check cur.end for search() vs returning True directly for startsWith()."),
      p("17.2 Problems", "Implement Trie II (Count Words & Erase)", "Medium", null, null, "Track count_prefix and count_end on every TrieNode to support O(L) erase.", "Increment count_prefix at each char on insert; decrement on erase.", "Supports countWordsEqualTo and countWordsStartingWith."),
      p("17.2 Problems", "Longest Word With All Prefixes (Complete String)", "Medium", null, null, "Insert all words into Trie, then check which word has every prefix marked end=True.", "Break ties by lexicographically smallest word.", "Simple O(sum of lengths) check."),
      p("17.2 Problems", "Count Distinct Substrings in a String", "Medium", null, null, "Insert every suffix s[i:] into a Trie; every newly created TrieNode = 1 new substring!", "Answer = total TrieNodes created + 1 (for empty substring if counted).", "Clean O(n^2) memory-sharing Trie trick."),
      p("17.2 Problems", "Bitwise Trie Prerequisites (Bit Manipulation)", "Easy", null, null, "Review extracting bit i from MSB (31) down to LSB (0) using `(num >> i) & 1`.", "To maximize XOR with x, always try taking opposite bit `1 - bit` in Trie.", "Use 2-element list `[None, None]` per binary Trie node for speed."),
      p("17.2 Problems", "Maximum XOR of Two Numbers in an Array", "Medium", "maximum-xor-of-two-numbers-in-an-array", 421, "Insert all numbers into 31-bit Trie, then query opposite bits MSB->LSB for each num.", "Use [None, None] nodes in Python to avoid dict hashing overhead.", "Precompute bit_len = max(nums).bit_length() to skip unnecessary leading 0 bits!"),
      p("17.2 Problems", "Maximum XOR With an Element From Array", "Hard", "maximum-xor-with-an-element-from-array", 1707, "Sort nums and offline queries by upper limit `m_i` ascending!", "Insert nums <= m_i lazily into Trie before answering each query.", "Remember to return answers in original query indices!"),
    ],
  },
  {
    id: 18,
    name: "Strings (Advanced Algorithms)",
    phase: "Phase 4: Tries & Advanced Strings",
    shortName: "Advanced Strings",
    description:
      "9 advanced pattern-matching problems covering Rabin-Karp, KMP (LPS array), Z-Algorithm, Shortest Palindrome, and Longest Happy Prefix.",
    beginnerSummary:
      "When naive O(n * m) string matching isn't fast enough, KMP, Z-Algorithm, and Rolling Hash (Rabin-Karp) achieve O(n + m) linear pattern matching by reusing prefix/suffix overlaps.",
    realWorldAnalogy:
      "Ctrl+F searching a massive book without re-reading characters you already know match.",
    pythonToolkit: [
      "KMP LPS (Longest Prefix Suffix) array",
      "Z-array z[i] on pattern + '#' + text",
      "Rolling Hash (base 256/31 mod 10^9+7)",
      "Stack balance counting for bracket reversals",
    ],
    pythonStarterCode: `# KMP LPS Array in Python\nlps = [0] * len(pat)\nj = 0\nfor i in range(1, len(pat)):\n    while j > 0 and pat[i] != pat[j]:\n        j = lps[j - 1]\n    if pat[i] == pat[j]:\n        j += 1\n    lps[i] = j`,
    problems: [
      p("18.1 Hard String Problems", "Minimum Add to Make Parentheses Valid", "Medium", "minimum-add-to-make-parentheses-valid", 921, "Count unmatched '(' and ')' greedily in one pass.", "Increment open on '('; if open > 0 decrement on ')', else increment close_needed.", "Answer = open + close_needed in O(1) space."),
      p("18.1 Hard String Problems", "Count and Say", "Medium", "count-and-say", 38, "Run-length encoding simulation iteratively n - 1 times.", "Group consecutive identical chars and emit str(count) + ch.", "Use itertools.groupby(s) in Python for a clean 3-line step!"),
      p("18.1 Hard String Problems", "Hashing in Strings Theory (Rabin-Karp)", "Medium", null, null, "Compute polynomial rolling hash modulo large prime to compare substrings in O(1).", "Verify character-by-character on hash match to prevent collision false positives.", "Use base 31/131 and mod 10**9 + 7."),
      p("18.1 Hard String Problems", "Repeated String Match (Rabin-Karp)", "Medium", "repeated-string-match", 686, "Repeat `a` enough times to cover `len(b)` plus at most one extra wrap-around.", "Check k = ceil(len(b) / len(a)) and k + 1 repetitions using Rabin-Karp or KMP.", "Python `b in a * k` is C-optimized; still implement rolling hash/KMP to learn it!"),
      p("18.1 Hard String Problems", "Find Index of First Occurrence (Z-Algorithm / KMP)", "Easy", "find-the-index-of-the-first-occurrence-in-a-string", 28, "Implement KMP LPS or Z-Algorithm on `needle + '#' + haystack` in O(n + m).", "Any index where z[i] == len(needle) or KMP j == len(needle) is a match!", "Master both LPS and Z-array here."),
      p("18.1 Hard String Problems", "KMP Algorithm (Pattern Searching)", "Hard", null, null, "Full KMP implementation finding ALL pattern occurrences in linear time.", "On mismatch, fallback j = lps[j - 1] instead of restarting text index i!", "On full match, record i - m and fallback j = lps[j - 1]."),
      p("18.1 Hard String Problems", "Shortest Palindrome", "Hard", "shortest-palindrome", 214, "Find longest palindromic prefix using KMP on `s + '#' + s[::-1]`!", "Last value of LPS gives length of longest prefix palindrome in O(n).", "Prepend reverse of remaining suffix in front of s."),
      p("18.1 Hard String Problems", "Longest Happy Prefix", "Hard", "longest-happy-prefix", 1392, "Literally return s[:lps[-1]] using the KMP LPS array!", "LPS[n - 1] is by definition the longest proper prefix that is also a suffix.", "Direct 10-line KMP payoff!"),
      p("18.1 Hard String Problems", "Count Palindromic Subsequences", "Hard", "count-palindromic-subsequences", 2484, "Interval/prefix-suffix DP counting palindromic subsequences.", "For length 5 palindromes (#2484), track pair counts from left and right.", "Or classic interval DP: dp[i][j] = dp[i+1][j] + dp[i][j-1] (+ 1 if match else - dp[i+1][j-1])."),
    ],
  },
];

// Flatten, assign sequential IDs 1..N, ranks, and 3-month (90-day) schedule starting 2026-12-08:
// Days 1-84: 5 problems/day (420 problems); Days 85-90: 6 problems/day (36 problems) => 456 problems in 90 days.
const PROBLEMS_PER_DAY = 5;
const TOTAL_DAYS = 90;
const START_DATE = "2026-12-08";

function getDayAndSlot(indexOneBased) {
  if (indexOneBased <= 84 * 5) {
    return {
      day: Math.ceil(indexOneBased / 5),
      slot: ((indexOneBased - 1) % 5) + 1,
    };
  }
  const rem = indexOneBased - 84 * 5;
  return {
    day: 84 + Math.ceil(rem / 6),
    slot: ((rem - 1) % 6) + 1,
  };
}

function addDays(isoDate, offset) {
  const d = new Date(isoDate + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

const problems = [];
const topics = [];
let globalCounter = 0;

for (const step of STEPS) {
  const topicProblemIds = [];
  const coreIds = [];
  step.problems.forEach((raw, idx) => {
    globalCounter++;
    const id = globalCounter;
    const { day, slot } = getDayAndSlot(id);
    topicProblemIds.push(id);
    if (idx < Math.min(5, step.problems.length)) {
      coreIds.push(id);
    }

    problems.push({
      key: `step${step.id}-p${id}`,
      id,
      leetcodeId: raw.leetcodeId,
      title: raw.title,
      slug: raw.slug || `striver-step-${step.id}-${id}`,
      url: raw.url,
      tufUrl: raw.tufUrl,
      platform: raw.platform,
      difficulty: raw.difficulty,
      paid: false,
      topicId: step.id,
      topicName: step.name,
      subStep: raw.subStep,
      phase: step.phase,
      topicRank: idx + 1,
      globalRank: id,
      importanceScore: Math.max(10, 100 - Math.floor((id / 460) * 80)),
      tier: idx < Math.min(5, step.problems.length) ? "Core Must-Know" : "Deep Mastery",
      day,
      slot,
      scheduledDate: addDays(START_DATE, day - 1),
      isCrossTopicDuplicate: false,
      isRevisit: false,
      whyImportant: raw.whyImportant,
      patternCue: raw.patternCue,
      pythonTip: raw.pythonTip,
    });
  });

  topics.push({
    id: step.id,
    name: step.name,
    shortName: step.shortName,
    phase: step.phase,
    description: step.description,
    beginnerSummary: step.beginnerSummary,
    realWorldAnalogy: step.realWorldAnalogy,
    pythonToolkit: step.pythonToolkit,
    pythonStarterCode: step.pythonStarterCode,
    problemIds: topicProblemIds,
    coreIds,
  });
}

const totalDays = TOTAL_DAYS;
const days = [];
for (let d = 1; d <= totalDays; d++) {
  const dayProbs = problems.filter((x) => x.day === d);
  const stepNames = Array.from(new Set(dayProbs.map((x) => `Step ${x.topicId}: ${x.topicName}`)));
  const phases = Array.from(new Set(dayProbs.map((x) => x.phase)));
  days.push({
    day: d,
    date: addDays(START_DATE, d - 1),
    phase: phases[0] || "Phase 1: Foundations",
    title: stepNames.join(" + "),
    topics: stepNames,
    problemKeys: dayProbs.map((x) => x.key),
  });
}

const foundationsProblems = problems.filter((x) => x.topicId <= 5).length;

const curriculum = {
  meta: {
    sheetName: "Striver's A2Z DSA Sheet (Python Edition)",
    language: "Python",
    startDate: START_DATE,
    endDate: addDays(START_DATE, totalDays - 1),
    totalEntries: problems.length,
    uniqueProblems: problems.length,
    totalTopics: topics.length,
    coreDays: Math.ceil(foundationsProblems / PROBLEMS_PER_DAY),
    coreProblems: foundationsProblems,
    totalDays,
    problemsPerDay: PROBLEMS_PER_DAY,
    recipientEmail: "mjdp4317@gmail.com",
    repoUrl: "https://github.com/jitendradurgaprasad/DSA",
    tufSheetUrl: TUF_SHEET_URL,
  },
  topics,
  days,
  problems,
};

const outPath = path.join(process.cwd(), "data", "curriculum.json");
fs.writeFileSync(outPath, JSON.stringify(curriculum, null, 2) + "\n", "utf-8");

console.log(
  `Generated Striver A2Z Python curriculum: ${problems.length} problems across ${topics.length} steps (${totalDays} days starting ${START_DATE}).`
);
for (const t of topics) {
  console.log(`  Step ${String(t.id).padStart(2, "0")}: ${t.name} -> ${t.problemIds.length} problems`);
}
