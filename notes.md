# Assignment Notes & Challenges

During the development of this assignment, several key JavaScript behaviors were observed and addressed.

## Challenges Faced

### 1. The Temporal Dead Zone (TDZ)
- **Issue**: Attempting to access `let` and `const` variables before declaration resulted in a `ReferenceError`.
- **Solution**: Wrapped these calls in `try/catch` blocks to observe the failure without crashing the entire script. This highlighted the difference between `var` (hoisted as `undefined`) and `let`/`const` (uninitialized).

### 2. Shallow Copies vs. Nested References
- **Issue**: Using the spread operator `{...obj}` only creates a shallow copy. Modifying a nested object property inside the copy also modified the original object.
- **Solution**: Demonstrated this behavior in Task 3.3 to prove that strictly shallow copies do not protect nested data structures.

### 3. Asynchronous Execution Order
- **Issue**: `setTimeout` with `0ms` delay did not execute immediately after the call.
- **Solution**: Used console logs to track the entry and exit points of the call stack, confirming that even a 0ms async task waits for the synchronous execution (main thread) to complete.

### 4. Array Methods return types
- **Issue**: Forgot to explicitly `return` the boolean condition in the `filter` method, which resulted in an empty array.
- **Solution**: Ensured every transformation method (`map`, `filter`) includes an explicit return statement or uses arrow function implicit returns.

## Key Insights
- **Closures** are powerful for creating factory functions (like `bonusCalculator`) that "remember" their environment.
- **Reduce** is highly versatile and can be used for both mathematical aggregation and counting items based on categories.
- **Destructuring with Defaults** is essential for handling real-world data where some object properties might be missing.
