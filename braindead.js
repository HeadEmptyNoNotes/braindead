// @ts-check

let current_test_root = document.querySelector("#braindead_testroot")
const NO_SHOW = "bd_no_show"

/**
 * @param {string} elemname
 * @param {string} the_class
 * @param {string | undefined} text
 * 
 * @returns {HTMLElement}
 * 
 * */
function __make_elem(elemname, the_class, text) {

    let elem = document.createElement(elemname)
    elem.classList.add(the_class)
    if (text === undefined) {
        elem.textContent = "undefined"
    } else {
        elem.textContent = text
    }
    console.log(elem)
    return elem

}

/**
 * @param {string} passfail
 * @param {string} testname
 * @param {string} asserttype
 * @param {string | undefined} expected
 * @param {string | undefined} gotten
 * 
 * @returns {Element}
 * 
 * */
function gen_response(passfail, testname, asserttype, expected, gotten) {
    let report_elem = document.createElement("li")
    let report_ul = document.createElement("ul")
    report_elem.classList.add("bd_assertresult")

    report_elem.insertAdjacentElement("beforeend", report_ul)

    report_ul.insertAdjacentElement("beforeend", __make_elem("li", "bd_passfail", passfail))

    report_ul.insertAdjacentElement("beforeend", __make_elem("li", "bd_testname", testname))

    if (asserttype != "bd_no_show") {
        report_ul.insertAdjacentElement("beforeend", __make_elem("li", "bd_asserttype", asserttype))

    }

    if (expected != "bd_no_show") {
        report_ul.insertAdjacentElement("beforeend", __make_elem("li", "bd_resultexpected", JSON.stringify(expected)))

    }
    if (gotten != "bd_no_show") {
        report_ul.insertAdjacentElement("beforeend", __make_elem("li", "bd_resultgotten", JSON.stringify(gotten)))
    }

    return report_elem
}

/**
 * @param {Element | null} root_node
 * @param {string} testname
 * @param {string} asserttype
 * @param {any} expected
 * @param {any} gotten
 * 
 * */
function show_success(root_node, testname, asserttype, expected, gotten) {
    let elem = gen_response("PASS!", testname, asserttype, expected, gotten)
    elem.classList.add("bd_success")
    root_node?.insertAdjacentElement("beforeend", elem)
}

/**
 * @param {Element | null} root_node
 * @param {string} testname
 * @param {string} asserttype
 * @param {string} expected
 * @param {string} gotten
 * 
 * */
function show_failure(root_node, testname, asserttype, expected, gotten) {
    let elem = gen_response("FAILURE!", testname, asserttype, expected, gotten)
    elem.classList.add("bd_failure")
    root_node?.insertAdjacentElement("beforeend", elem)
}

/**
 * @param {Element | null} root_node
 * @param {string} testname
 * @param {any} thrown
 * 
 * */
function show_error(root_node, testname, thrown) {
    let elem = null

    if (thrown instanceof Error) {
        elem = gen_response("ERROR!", testname, NO_SHOW, NO_SHOW, NO_SHOW)
        elem.classList.add("bd_failure")
        elem.classList.add("bd_error")
        let assertlist = /** @type {Element} */ (elem.firstChild)
        let error = thrown
        let messageline_elem = document.createElement("li")
        messageline_elem.classList.add("bd_errormessage")
        messageline_elem.textContent = error.message
        assertlist?.insertAdjacentElement("beforeend", messageline_elem)

        let stacktrace_elem = document.createElement("li")
        stacktrace_elem.classList.add("bd_stacktrace")
        assertlist.insertAdjacentElement("beforeend", stacktrace_elem)


        let stacktrace_details = document.createElement("details")
        let stacktrace_summ = document.createElement("summary")
        stacktrace_summ.textContent = "Stack Trace"

        let tracelist_elem = document.createElement("ul")
        tracelist_elem.classList.add("bd_tracelist")
        stacktrace_details.insertAdjacentElement("beforeend", tracelist_elem)


        let lines = error.stack?.split('\n').map(line => line.trim()) || [];

        for (let line of lines) {
            let lineelem = document.createElement("li")
            lineelem.textContent = line
            tracelist_elem.insertAdjacentElement("beforeend", lineelem)
        }

        stacktrace_details.insertAdjacentElement("beforeend", stacktrace_summ)
        stacktrace_elem.insertAdjacentElement("beforeend", stacktrace_details)

    } else {
        elem = gen_response("ERROR!", testname, NO_SHOW, NO_SHOW, thrown)
        elem.classList.add("bd_failure")
        elem.classList.add("bd_error")
    }





    if (elem) {
        root_node?.insertAdjacentElement("beforeend", elem)
    } else {
        let thingy = document.createElement("li")
        thingy.textContent = "ERROR! Unknown Throwable"
        root_node?.insertAdjacentElement("beforeend", thingy)
    }
}

class Asserts {

    /**
     * 
     * @param {string} testname 
     * @param {Element} testroot 
     */
    constructor(testname, testroot) {
        this.testname = testname
        this.testroot = testroot
        this.thistestroot = document.createElement("li")
        let testnametitle = document.createElement("h3")
        testnametitle.textContent = testname
        this.thistestroot.insertAdjacentElement("beforeend", testnametitle)
        this.thistestroot.classList.add("bd_test")
        this.testlist = document.createElement("ul")
        this.thistestroot.insertAdjacentElement("beforeend", this.testlist)
        this.testroot.insertAdjacentElement("beforeend", this.thistestroot)
        this.has_asserted = false
        this.has_failure = false
        this.has_error = false
    }

    /**
     * 
     * @param {any} a 
     * @param {any} b 
     */
    are_equal(a, b) {
        this.has_asserted = true
        if (a === b) {
            show_success(this.testlist, this.testname, "Equality", a, b)
        } else {
            this.has_failure = true
            show_failure(this.testlist, this.testname, "Equality", a, b)
        }
    }

    /**
     * 
     * @param {any} a 
     */
    is_truthy(a) {
        this.has_asserted = true
        if (a) {
            show_success(this.testlist, this.testname, "Truthiness", NO_SHOW, a)
        } else {
            this.has_failure = true
            show_failure(this.testlist, this.testname, "Truthiness", "Something truthy", a)
        }
    }

    /**
     * 
     * @param {any} a 
     */
    is_falsy(a) {
        this.has_asserted = true
        if (!a) {
            show_success(this.testlist, this.testname, "Falsiness", NO_SHOW, a)
        } else {
            this.has_failure = true
            show_failure(this.testlist, this.testname, "Falsiness", NO_SHOW, a)
        }
    }

    __finalize() {
        if (this.has_error) {
            this.thistestroot.classList.add("bd_test_errored")
        } else if (this.has_failure) {
            this.thistestroot.classList.add("bd_test_failed")
        } else if (this.has_asserted) {
            this.thistestroot.classList.add("bd_test_succeeded")
        } else {
            this.thistestroot.classList.add("bd_test_empty")
        }

    }

}

export class TestGroup {
    /**
     * 
     * @param {string} groupname 
     * @param {Element} [testroot] 
     */
    constructor(groupname, testroot) {
        this.groupname = groupname
        this.testroot = testroot || current_test_root
        let grouproot = document.createElement("div")
        this.testlist = document.createElement("ul")
        grouproot.classList.add("bd_group")
        this.grouproot = grouproot
        this.title_elem = document.createElement("h2")
        this.title_elem.textContent = groupname
        this.grouproot.insertAdjacentElement("beforeend", this.title_elem)

        this.test_counts = { success: 0, fail: 0, started: 0, empty: 0 }
        this.test_count_elem = document.createElement("span")
        this.test_count_elem.classList.add("bd_test_count")
        this.test_success_count_elem = document.createElement("span")
        this.test_success_count_elem.classList.add("bd_test_success_count")
        this.test_fail_count_elem = document.createElement("span")
        this.test_fail_count_elem.classList.add("bd_test_fail_count")
        this.test_in_flight_count_elem = document.createElement("span")
        this.test_in_flight_count_elem.classList.add("bd_test_in_flight_count")
        let testcounts_elem = document.createElement("div")
        testcounts_elem.classList.add("bd_assertcounts")
        testcounts_elem.insertAdjacentElement("beforeend", this.test_count_elem)
        testcounts_elem.insertAdjacentText("beforeend", " ")
        testcounts_elem.insertAdjacentElement("beforeend", this.test_success_count_elem)
        testcounts_elem.insertAdjacentText("beforeend", " ")
        testcounts_elem.insertAdjacentElement("beforeend", this.test_fail_count_elem)
        testcounts_elem.insertAdjacentText("beforeend", " ")
        testcounts_elem.insertAdjacentElement("beforeend", this.test_in_flight_count_elem)
        this.grouproot.insertAdjacentElement("beforeend", testcounts_elem)
        console.log(grouproot)
        console.log(this.testroot)
        this.grouproot.insertAdjacentElement("beforeend", this.testlist)
        this.testroot?.insertAdjacentElement("beforeend", grouproot)
    }

    /**
     * 
     * @param {boolean} passes 
     */
    __inc_test_count(passes) {
        if (passes) {
            this.test_counts.success += 1
        } else {
            this.test_counts.fail += 1
        }
        this.__render_test_counts()
    }

    __inc_tests_started() {
        this.test_counts.started += 1
        this.__render_test_counts()
    }

    __inc_tests_empty() {
        this.test_counts.empty += 1
        this.__render_test_counts()
    }



    __render_test_counts() {
        let counters = this.test_counts
        let total_elem = this.test_count_elem
        let success_elem = this.test_success_count_elem
        let fail_elem = this.test_fail_count_elem
        let inflight_elem = this.test_in_flight_count_elem
        let actualtotal = counters.success + counters.fail
        let finishedtests = counters.success + counters.fail
        let inflight = counters.started - finishedtests - counters.empty

        total_elem.textContent = `Tests: ${actualtotal}`
        success_elem.textContent = `Passing: ${counters.success}`
        inflight_elem.textContent = `In Flight: ${inflight}`
        fail_elem.textContent = `Failing: ${counters.fail}`

    }

    /**
     * 
     * @param {string} testname 
     * @param {(arg0: Asserts) => any} fn 
     */
    async test(testname, fn) {
        let asserts = new Asserts(testname, this.testlist)
        this.__inc_tests_started()

        try {
            await fn(asserts)
            if (asserts.has_asserted) {
                this.__inc_test_count(!asserts.has_failure)
            } else {
                console.log("asserts didn't do any for ", testname)
                this.__inc_tests_empty()

            }
        } catch (e) {
            if (e instanceof Error) {
                show_error(asserts.testlist, testname, e)
            } else {
                show_error(asserts.testlist, testname, e || "Unknown Thrown")
            }
            asserts.has_error = true
            this.__inc_test_count(false)
        }
        asserts.__finalize()

    }


    /**
     * 
     * @param {string} testname 
     * @param {string} errortype 
     * @param {(arg0: Asserts) => any} fn 
     */
    async test_errors_out(testname, errortype, fn) {
        let asserts = new Asserts(testname, this.testlist)
        this.__inc_tests_started()
        try {
            await fn(asserts)
            show_failure(asserts.testlist, testname, "Throws Error", errortype, "null")
            asserts.has_failure = true
            this.__inc_test_count(false)
        } catch (e) {
            if (e instanceof Error) {
                if (errortype == e.name || errortype == "any") {
                    show_success(asserts.testlist, testname, "Errors Out", errortype, e.name)
                    if (asserts.has_asserted) {
                        this.__inc_test_count(!asserts.has_failure)
                    } else {
                        asserts.has_asserted = true
                        this.__inc_test_count(true)
                    }
                } else {
                    show_failure(asserts.testlist, testname, "Error Kind", errortype, e.name)
                    show_error(asserts.testlist, testname, e)
                    this.__inc_test_count(false)
                    asserts.thistestroot.classList.add("bd_test_errored")
                    asserts.has_error = true
                }
            } else {
                show_error(asserts.testlist, testname, e?.toString() || "Unknown Thrown")
                this.__inc_test_count(false)
                asserts.has_error = true
            }

        }
        asserts.__finalize()

    }


}


