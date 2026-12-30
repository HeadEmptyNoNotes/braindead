// @ts-check
import TestGroup from "../braindead.js"

let g = new TestGroup("Basic Functionality")

g.test("Has Failure", (asserts) => {
    asserts.are_js_equal(0, 0)
    asserts.is_truthy(false)
})

g.test("All Failures", (asserts) => {
    asserts.is_falsy(true)
    asserts.is_truthy(false)
    asserts.are_js_equal(0, 1)
    asserts.are_js_equal({ foo: "bar" }, { foo: "bar" })
    asserts.are_js_equal(NaN, NaN, "absurd that two NaNs aren't equal")
    asserts.are_equal(0, 1)
    asserts.is_typeof("string", 42)
    asserts.is_instanceof(String, "thing", "primitive 'thing' would need to be boxed to be an instanceof String, even though it reports its type as 'String'")
})

g.test("All Success", (asserts) => {
    asserts.are_js_equal(0, 0)
    asserts.are_equal({ foo: "bar" }, { foo: "bar" })
    asserts.are_equal(NaN, NaN)
    asserts.is_truthy("yes")
    asserts.is_falsy("")
    asserts.is_typeof("string", "thing")
    asserts.is_instanceof(TestGroup, g)
})

g.test("Asserts Return Bools", async (asserts) => {
    let dummyroot = document.createElement("div")
    let g_boolish = new TestGroup("dummy group", dummyroot)
    // This adds one to the global count's test tally. 
    // Not gonna mess up the entire lib just to fix this.
    await g_boolish.test("dummy", (dummy_asserts) => {
        asserts.is_truthy(dummy_asserts.are_js_equal(0, 0), "are_js_equal on 0")
        asserts.is_truthy(dummy_asserts.are_equal({ foo: "bar" }, { foo: "bar" }), "are_equal, two objects")
        asserts.is_truthy(dummy_asserts.are_equal(NaN, NaN), "are equal, two NaNs")
        asserts.is_truthy(dummy_asserts.is_truthy("yes"), "is_truthy on 'yes'")
        asserts.is_truthy(dummy_asserts.is_falsy(""), "is_falsy on ''")
        asserts.is_truthy(dummy_asserts.is_typeof("string", "thing"), "is_typeof between 'string' and 'thing'")
        asserts.is_truthy(dummy_asserts.is_instanceof(TestGroup, g), "is_instanceof on TestGroup and g")
        asserts.is_falsy(dummy_asserts.is_falsy(true), "is_falsy on true")
        asserts.is_falsy(dummy_asserts.is_truthy(false), "is_truthy on false")
        asserts.is_falsy(dummy_asserts.are_js_equal(0, 1), "are_js_equal on 0 and 1")
        asserts.is_falsy(dummy_asserts.are_js_equal({ foo: "bar" }, { foo: "bar" }), "are_js_equal between two objects")
        asserts.is_falsy(dummy_asserts.are_js_equal(NaN, NaN), "are_js_equal on NaNs")
        asserts.is_falsy(dummy_asserts.are_equal(0, 1), "are_equal on 0 and 1")
        asserts.is_falsy(dummy_asserts.is_typeof("string", 42), "is_typeof between 'string' and 42")
        asserts.is_falsy(dummy_asserts.is_instanceof(String, "thing"), "is_instanceof on String and 'thing'")

    })
})

/**
 * 
 * @param {number} ms 
 * @returns 
*/
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
g.test("In flight shows", async (asserts) => {
    await sleep(10000)
    asserts.are_js_equal(0, 0)
})

/**
 * 
 * @param {number} milliseconds 
 */
function blockThread(milliseconds) {
    const start = Date.now();
    while (Date.now() - start < milliseconds) {
        // Intentionally do nothing to keep the call stack occupied
    }
}
g.test("non-async block", (asserts) => {
    blockThread(100)
    asserts.are_js_equal(0, 0)
})

g.test("Nothing", (asserts) => {

})


g.test("Catches Error", (asserts) => {
    // @ts-ignore
    (null).foo()
})

let error_g = new TestGroup("Test_Errors_Out")

error_g.test("Catches Non-Error Thrown", (asserts) => {
    throw ["why", "would", "anyone", "do", "this"]
})

error_g.test_errors_out("Expects Error", "any", (asserts) => {
})

error_g.test_errors_out("Wrong Error", "TypeError", (asserts) => {
    throw new Error("This is the wrong error")
})

error_g.test_errors_out("Right Error Thrown", "TypeError", (asserts) => {
    // @ts-ignore
    (null).foo()
})

