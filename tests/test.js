// @ts-check
import * as bd from "../braindead.js"

let g = new bd.TestGroup("Group 1")

g.test("Has Failure", (asserts) => {
    asserts.are_equal(0, 0)
    asserts.is_truthy(false)
})

g.test("Multiple Failures", (asserts) => {
    asserts.is_falsy(true)
    asserts.are_equal(0,1)
    asserts.are_equal({foo:"bar"},1)
})

/**
 * 
 * @param {number} ms 
 * @returns 
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
g.test("In flight shows", async (asserts) => {
    await sleep(10000)
    asserts.are_equal(0,0)
})

g.test("Nothing", (asserts) => {

})

g.test("All Success", (asserts) => {
    asserts.are_equal(0,0)
})

g.test("Catches Error", (asserts) => {
    // @ts-ignore
    (null).foo()
})

g.test("Catches Non-Error Thrown", (asserts) => {
    throw ["why", "would", "anyone", "do", "this"]
})

g.test_errors_out("Expects Error", "any", (asserts) => {
})

g.test_errors_out("Wrong Error", "TypeError", (asserts) => {
    throw new Error("This is the wrong error")
})

g.test_errors_out("Right Error Thrown", "TypeError", (asserts) => {
    // @ts-ignore
    (null).foo()
})

