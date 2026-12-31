
# BrainDead

A stupid little single-file test framework for JS that reports results as DOM.

## How To Use

Put braindead.js somewhere in your project. In a tests
js script next to it, put

```javascript
import TestGroup from "braindead.js"

let g = new TestGroup("Basic Functionality")

g.test("This is a test", (asserts) => {
    asserts.are_equal(0, 0)
})
```

When ran in an HTML page with a "#braindead_testroot" element and the
the stylesheet in tests/style.css, it looks like this:

![A screenshot of the test result, showing the test "This is a test" as passing](docs/how-to-use.png)

(For additional examples, see [BrainDead's own tests](tests/test.js).)

## Nice. What?

BrainDead collects tests in TestGroups. A test is a label, and a 
function that accepts an Asserts object. A test may have multiple
asserts, and if any one of them fails then the test is marked
a failure.

### Additionally...

There are two test methods, `.test()` (which marks the test
as a failure if anything is thrown) and `.test_errors_out(`) (which
expects the provided error type to be thrown, and fails if it is
not thrown or if a different thing is thrown).

Both `.test()` and `.test_errors_out()` are async, and await the provided
test functions. If a test is async and takes a while, it will be 
shown and counted as in-flight until it resolves.

If a `.test()` test makes no assertions, it is considered "empty" and is not
counted as part of the test totals.

For ease of scripting, the current test counts (started, passed,
failed, empty) are at `globalThis.global_test_counts`

The DOM generated is not styled, and is heavily annotated with classes. 
The [testing stylesheet](tests/style.css) is example of styling
that fits this project's needs, and a project can style its test
page any way it likes.

### Configuration

The DOM node used to render tests may be set by calling
change_current_test_root(). The title at the top of the 
test results can be changed by calling change_main_title_text()

### Assertions

BrainDead currently has six assertions.

- `are_equal(a, b)` compares a and b via a deep equality check
- `are_js_equal(a, b)` compares a and b using ===
- `is_truthy(a)` checks if a is considered truthy by an if statement
- `is_falsy(a)` checks if a is considered falsy by an if statement
- `is_instanceof(a_class, a)` checks if object a is considered an `instanceof` a_class
- `is_typeof(typestring, a)` checks if `typeof` for primitive a is the typestring

Assertions are *not* fatal, allowing every assertion in a test
to be triggered even when some are failing.

Assertions accept a string as an optional last parameter,
which is added to the assert display as a comment.

Assertions return a boolean noting if the assertion passed or failed.

More assertions may be added at a later time. Please feel free
to request more/submit a pull request (provided that you observe
the next section).

## Human Authorship

With the possible exception of vendored dependencies (below
`/* BEGIN VENDORED */` in braindead.js),
all of the code and documentation in this repository is human-authored.
As this library is intended to be used to prove correctness in
other projects,
it is very important that every line be written with intention
and reviewed
carefully, and the only way that this is possible is if
every line is written
by hand. 

## Tests

The [tests/](tests/) dir is an example of the library in use, and 
demonstrates how the testing framework performs in
many (hopefully most) situations. 

The rendered view is below.

![A screenshot of the project's tests](docs/test-page.png)
