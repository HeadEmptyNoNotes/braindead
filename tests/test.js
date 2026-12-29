// @ts-check
import * as bd from "../braindead.js"

let g = new bd.TestGroup("Group 1")

g.test("Has Failure", (asserts) => {
    asserts.are_equal(0, 0)
    asserts.is_truthy(false)
})

g.test("Nothing", (asserts) => {

})

g.test("All Success", (asserts) => {
    asserts.are_equal(0,0)
})

