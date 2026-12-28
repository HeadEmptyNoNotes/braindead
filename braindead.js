// @ts-check

let current_test_root = document.querySelector("#braindead_testroot")

/**
 * @param {string} elemname
 * @param {string} the_class
 * @param {string} text
 * 
 * @returns {HTMLElement}
 * 
 * */
function __make_elem(elemname, the_class, text) {

    let elem = document.createElement(elemname)
    elem.classList.add(the_class)
    elem.textContent = text
    console.log(elem)
    return elem

}

/**
 * @param {string} label
 * @param {string} [message]
 * @param {string} [expected]
 * @param {string} [gotten]
 * 
 * @returns {Element}
 * 
 * */
export function gen_response(label, message, expected, gotten) {
    let report_elem = document.createElement("ul")
    report_elem.classList.add("bd_testresult")

    report_elem.insertAdjacentElement("beforeend", __make_elem("li", "bd_testlabel", label))

    if (message != undefined) {
        report_elem.insertAdjacentElement("beforeend", __make_elem("li", "bd_testmessage", message))

    }

    if (expected != undefined) {
        report_elem.insertAdjacentElement("beforeend", __make_elem("li", "bd_testexpected", expected))

    }
    if (gotten != undefined) {
        report_elem.insertAdjacentElement("beforeend", __make_elem("li", "bd_testgotten", gotten))
    }

    return report_elem
}

/**
 * @param {Element | null} root_node
 * @param {string} label
 * @param {string} [message]
 * @param {string} [expected]
 * @param {string} [gotten]
 * 
 * */
export function show_success(root_node, label, message, expected, gotten) {
    let elem = gen_response(label, message, expected, gotten)
    elem.classList.add("bd_success")
    root_node?.insertAdjacentElement("beforeend", elem)
}

/**
 * @param {Element | null} root_node
 * @param {string} label
 * @param {string} [message]
 * @param {string} [expected]
 * @param {string} [gotten]
 * 
 * */
export function show_failure(root_node, label, message, expected, gotten) {
    let elem = gen_response(label, message, expected, gotten)
    elem.classList.add("bd_failure")
    root_node?.insertAdjacentElement("beforeend", elem)
}

/**
 * @param {Element | null} root_node
 * @param {string} label
 * @param {Error} error
 * @param {string} [message]
 * 
 * */
export function show_error(root_node, label, error, message) {
    let elem = gen_response(label, message)
    elem.classList.add("bd_failure")
    elem.classList.add("bd_error")

    let errelem = document.createElement("li")
    errelem.classList.add("bd_errordetails")

    let errmessageelem = document.createElement("p")
    errmessageelem.classList.add("bd_errormessage")

    let splitsville = error.stack?.split("\n")
    for (let line in splitsville) {
        let lineelem = document.createElement("p")
        lineelem.classList.add("bd_errstackline")
        lineelem.textContent = line
        errmessageelem.insertAdjacentElement("beforeend", lineelem)
    }

    errelem.insertAdjacentElement("beforeend", errmessageelem)

    root_node?.insertAdjacentElement("beforeend", elem)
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
    }

    /**
     * 
     * @param {any} a 
     * @param {any} b 
     */
    are_equal(a, b) {
        if (a === b) {
            show_success(this.testroot, this.testname, "Equality", a, b)
        } else {
            show_failure(this.testroot, this.testname, "Equality", a, b)
        }
    }

    /**
     * 
     * @param {any} a 
     */
    is_truthy(a) {
        if (a) {
            show_success(this.testroot, this.testname, "Truthiness", undefined, a)
        } else {
            show_failure(this.testroot, this.testname, "Truthiness", "Something truthy", a)
        }
    }

    /**
     * 
     * @param {any} a 
     */
    is_falsy(a) {
        if (!a) {
            show_success(this.testroot, this.testname, "Falsiness", undefined, a)
        } else {
            show_failure(this.testroot, this.testname, "Falsiness", undefined, a)
        }
    }
}

class TestGroup {
    /**
     * 
     * @param {string} groupname 
     * @param {Element} [testroot] 
     */
    constructor(groupname, testroot) {
        this.groupname = groupname
        this.testroot = testroot
        let grouproot = document.createElement("ul")
        grouproot.classList.add("bd_group")
        this.grouproot = grouproot
    }


}

/**
 * 
 * @param {string} testname 
 * @param {() => any} fn 
 * @param {Asserts | undefined} asserts
 */
export async function test(testname, fn, asserts) {
    asserts = asserts || new Asserts(testname, current_test_root || document.body)
    try {
        fn()
    } catch(e) {
        if (e instanceof Error) {
            show_error(asserts.testroot, testname, e)
        }
    } 
}

