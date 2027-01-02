// Renders the listing's five pictures into assets/: listing-1.png to listing-5.png, 960 x 540 (the marketplace takes
// 600 to 1000 pixels wide, between 1.5:1 and 1.8:1, under 5 MB: the `ghl` CLI checks it at upload). What they may show
// is in listing.html: the app is white-label (D275), so the CRM's screens are redrawn without its name, its logo or its
// look. The icons are Lucide's, read from the dashboard's packages. Playwright and Chromium come from outside the repo:
//   NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/listing.cjs
"use strict"

const {chromium} = require("playwright")
const fs = require("fs")
const path = require("path")

const LUCIDE = path.join(__dirname, "../../../app/node_modules/@lucide/vue/dist/esm/icons")
const LOGOS = path.join(__dirname, "../../../design/system/assets/Logos")
const ASSETS = path.join(__dirname, "../assets")

const mark = (height) => `<img style="height:${height}px; flex:none" src="file://${LOGOS}/prooftell-mark.svg" />`
const brand = `<img class="brand" src="file://${LOGOS}/prooftell-logo-inverse.svg" />`
const icons = new Set()
const i = (name, style = "") => {
    icons.add(name)
    return `<svg class="i" style="${style}"><use href="#${name}" /></svg>`
}

function symbol(name) {
    const file = fs.readFileSync(path.join(LUCIDE, `${name}.mjs`), "utf8")
    const {node} = eval(`(${file.match(/const __iconData = (\{[\s\S]*?\n\});/)[1]})`)
    const attributes = (all) =>
        Object.entries(all)
            .filter(([key]) => key !== "key")
            .map(([key, value]) => `${key}="${value}"`)
            .join(" ")
    const shapes = node.map(([tag, all]) => `<${tag} ${attributes(all)} />`).join("")
    return `<symbol id="${name}" viewBox="0 0 24 24">${shapes}</symbol>`
}

/** The mark's shapes, large, behind the words. */
const shapes = (style) => `<svg class="shape" style="${style}" viewBox="0 0 140 160">
    <path fill="#4db38e" d="M32 0 H88 A52 52 0 0 1 88 104 H32 Z" />
    <path fill="#2f6bf0" d="M32 0 A32 32 0 0 1 64 32 V128 A32 32 0 0 1 0 128 V32 A32 32 0 0 1 32 0 Z" />
    <path fill="#1c3fbf" d="M32 76 A32 32 0 0 1 64 108 V128 A32 32 0 0 1 0 128 V108 A32 32 0 0 1 32 76 Z" />
    <path fill="#275c99" d="M32 76 A32 32 0 0 1 63.75 104 H32 Z" />
</svg>`
const behind = shapes("height: 620px; left: -210px; top: 470px; opacity: 0.2")

const scene = (n, title, lead, inside) => `<div class="scene" id="listing-${n}">
    ${behind}
    ${brand}
    <div class="copy"><h1>${title}</h1><p class="lead">${lead}</p></div>
    ${inside}
</div>`

// The four actions, by the names they carry on every platform (integrations/CLAUDE.md).
const ACTIONS = ["Look up a phone number", "Verify an email address", "Look up an IP address", "Assess the risk of an identity"]
const ours = `<span class="tile ours">${mark(30)}</span>`
const tile = (icon) => `<span class="tile">${i(icon)}</span>`
const builder = (name) => `<div class="bar">${i("workflow", "color:#677084")}${name}<span class="end"><i>Draft</i><span class="b go">Publish</span></span></div>`
const wire = (left, top, width, height) => `<i class="wire" style="left:${left}px; top:${top}px; width:${width}px; height:${height}px"></i>`

// 1. The four actions, in the builder's list.
const actions = () =>
    scene(
        1,
        "Verify every contact in your workflows",
        "Four actions check a phone number, an email address or an IP address, or score the three as one risk.",
        `<div class="win">
        ${builder("New lead")}
        <div class="canvas">
            <div class="node" style="left: 18px; top: 50px">${tile("user-plus")}<div>Contact created<small>Trigger</small></div></div>
            ${wire(118, 136, 3, 56)}
            <div class="node ours" style="left: 18px; top: 192px">${ours}<div>Look up a phone number<small>ProofTell</small></div></div>
            ${wire(118, 281, 3, 56)}
            <div class="node" style="left: 42px; top: 337px; height: 64px; padding: 0 22px; color: #677084; border-style: dashed">${i("plus")}Add action</div>
        </div>
        <div class="panel" style="width: 460px">
            <h3>Actions</h3>
            <div class="find">${i("search")}ProofTell</div>
            <div class="over">Installed apps</div>
            <div class="lit" style="margin: 0 -10px; padding: 0 10px">${ACTIONS.map((name, n) => `<div class="act" style="${n ? "" : "border-top: 0"}">${ours}${name}</div>`).join("")}</div>
        </div>
        <div class="note" style="right: 24px; top: 590px">${i("check")}Four checks, in any workflow</div>
    </div>`,
    )

// 2. An If/Else on the email's result.
const branch = () =>
    scene(
        2,
        "Let the answer decide the next step",
        "Each action hands its answer to the steps after it: branch on an email’s result, text only the mobile numbers.",
        `<div class="win">
        ${builder("Welcome sequence")}
        <div class="canvas">
            <div class="node ours" style="left: 244px; top: 36px">${ours}<div>Verify an email address<small>ProofTell</small></div></div>
            ${wire(435, 122, 3, 42)}
            <div class="node" style="left: 318px; top: 164px">${tile("split")}<div>If / Else<small>Email result</small></div></div>
            ${wire(435, 250, 3, 36)}
            ${wire(216, 284, 443, 3)}
            ${wire(216, 284, 3, 68)}
            ${wire(656, 284, 3, 68)}
            <span class="tag yes" style="left: 142px; top: 298px">deliverable</span>
            <span class="tag" style="left: 574px; top: 298px">anything else</span>
            <div class="node" style="left: 104px; top: 352px">${tile("mail")}<div>Send email<small>Welcome</small></div></div>
            <div class="node" style="left: 554px; top: 352px">${tile("tag")}<div>Add tag<small>review</small></div></div>
            <div class="card lit" style="position: absolute; left: 40px; top: 474px; width: 792px; padding: 14px 28px 4px; background: #fff">
                <div class="over" style="margin-bottom: 8px">What the action returns</div>
                <div class="out"><code>result</code><b>deliverable</b></div>
                <div class="out"><code>reason</code><b>mailbox_exists</b></div>
            </div>
        </div>
        <div class="note" style="right: 64px; top: 522px">${i("check")}The answer, ready to act on</div>
    </div>`,
    )

// The dashboard, as it is: the sidebar's entries and the Integrations card.
const NAV = [
    ["layout-dashboard", "Overview"],
    ["smartphone", "Phone"],
    ["mail", "Email"],
    ["globe", "IP address"],
    ["gauge", "Risk score"],
    ["files", "Files"],
    ["key-round", "API keys"],
    ["blocks", "Integrations"],
]
const side = (on) =>
    `<div class="side"><img src="file://${LOGOS}/prooftell-logo.svg" />${NAV.map(([icon, name]) => `<span class="${name === on ? "on" : ""}">${i(icon)}${name}</span>`).join("")}</div>`
const ACCOUNT = "Northwind Dental"

// 3. The sub-account connected.
const connected = () =>
    scene(
        3,
        "Connect a sub‑account in a minute",
        "Install the app, choose your ProofTell organization, and pick Live or the free Sandbox.",
        `<div class="win">
        ${side("Integrations")}
        <div class="page">
            <h2>Integrations</h2>
            <p style="margin: 8px 0 28px">Use ProofTell where your team works.</p>
            <div class="card">
                <div style="font-size: 28px; font-weight: 650">LeadConnector</div>
                <p style="margin: 10px 0 26px">The four checks as workflow actions, and every contact checked with the results saved on each contact.</p>
                <div class="lit" style="margin: 0 -14px; padding: 16px 14px">
                    <div style="display: flex; align-items: center; justify-content: space-between">
                        <b style="font-weight: 620">${ACCOUNT}</b><span class="badge">${i("zap")}Live</span>
                    </div>
                    <p style="font-size: 21px; margin: 2px 0 16px">Connected just now</p>
                    <div style="display: flex; gap: 12px"><span class="b">Check all contacts</span><span class="b quiet" style="background: none">Disconnect</span></div>
                </div>
            </div>
        </div>
        <div class="note" style="right: 34px; top: 592px">${i("check")}Your sub‑account, connected</div>
    </div>`,
    )

// 4. The file of every contact, before the run: the checks chosen, what a save will do. No price (D38).
const estimate = () =>
    scene(
        4,
        "Check every contact at once",
        "Check all contacts reads the sub‑account’s contacts into a file. Choose the checks, see the cost, then run.",
        `<div class="win">
        ${side("Files")}
        <div class="page">
            <h2>${ACCOUNT} — contacts.csv</h2>
            <p style="margin: 8px 0 26px">1,284 rows, from LeadConnector</p>
            <div style="display: flex; gap: 14px; margin-bottom: 22px">
                <div class="pick"><span class="tick">${i("check")}</span><div>Phone: line type<small>Reads the phone</small></div></div>
                <div class="pick"><span class="tick">${i("check")}</span><div>Email verification<small>Reads the email</small></div></div>
            </div>
            <div class="card">
                <div class="count"><div>1,284<small>Rows</small></div><div>1,271<small>Unique rows</small></div></div>
                <p style="margin-bottom: 22px; font-size: 23px; line-height: 31px">Once the check has run, you can save its results on your contacts, in 8 custom fields.</p>
                <span class="b go">${i("play")}Run 2 signals</span>
            </div>
        </div>
        <div class="note" style="right: 34px; top: 634px">${i("check")}Nothing runs before you confirm</div>
    </div>`,
    )

// 5. A contact after the save: fields a line type and an email check fill (the api's CrmFields), six of the eight.
const FIELDS = [
    ["ProofTell: phone valid", "true"],
    ["ProofTell: line type", "mobile"],
    ["ProofTell: phone country", "US"],
    ["ProofTell: email result", "deliverable"],
    ["ProofTell: email reason", "mailbox_exists"],
    ["ProofTell: checked on", "Jan 2, 2027"],
]
const contact = () =>
    scene(
        5,
        "The results, saved on each contact",
        "In custom fields named ProofTell, ready for your filters, your lists and your workflows.",
        `<div class="win">
        <div class="bar"><i>Contacts</i><i>/</i>Maya Thompson</div>
        <div class="who"><span class="face">MT</span><div><b>Maya Thompson</b><small>+1 202 555 0142 · maya@northwind.example</small></div></div>
        <div class="group">
            <div class="over" style="margin-bottom: 18px">ProofTell</div>
            <div class="lit" style="margin: 0 -14px; padding: 0 14px">${FIELDS.map(([label, value], n) => `<div class="field" style="${n ? "" : "border-top: 0"}"><span>${label}</span><b>${value}</b></div>`).join("")}</div>
        </div>
        <div class="note" style="right: 34px; top: 650px">${i("check")}Saved by ProofTell</div>
    </div>`,
    )

async function main() {
    const scenes = [actions(), branch(), connected(), estimate(), contact()].join("\n")
    const html = fs
        .readFileSync(path.join(__dirname, "listing.html"), "utf8")
        .replace("<!--ICONS-->", [...icons].map(symbol).join(""))
        .replace("<!--SCENES-->", scenes)
    const source = path.join(__dirname, ".listing.tmp.html")
    fs.writeFileSync(source, html)
    fs.mkdirSync(ASSETS, {recursive: true})
    const browser = await chromium.launch({executablePath: process.env.CH})
    try {
        // 1440 x 810 drawn, 960 x 540 saved.
        const page = await browser.newPage({viewport: {width: 1440, height: 810}, deviceScaleFactor: 2 / 3})
        await page.goto(`file://${source}`)
        await page.evaluate(() => document.fonts.ready)
        for (const n of [1, 2, 3, 4, 5]) {
            // Alone on the page: one that stands below others loses its last pixels.
            await page.addStyleTag({content: `.scene { display: none } #listing-${n} { display: block !important }`})
            await page.locator(`#listing-${n}`).screenshot({path: path.join(ASSETS, `listing-${n}.png`)})
            await page.evaluate(() => document.head.lastElementChild.remove())
        }
    } finally {
        await browser.close()
        fs.unlinkSync(source)
    }
}

main().catch((error) => {
    console.error(error.message)
    process.exit(1)
})
