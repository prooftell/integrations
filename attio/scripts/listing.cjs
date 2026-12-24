// Renders the listing's four pictures, assets/listing-1.png to listing-4.png: 2960 x 1848, opaque, as Attio asks. The
// page around them and what they may show are in listing.html; the icons are Lucide's, read from the dashboard's
// packages. Playwright and Chromium come from outside the repo, as for icon.cjs:
//   NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/listing.cjs
"use strict"

const {chromium} = require("playwright")
const fs = require("fs")
const path = require("path")

const LUCIDE = path.join(__dirname, "../../../app/node_modules/@lucide/vue/dist/esm/icons")
const LOGOS = path.join(__dirname, "../../../design/system/assets/Logos")
const ASSETS = path.join(__dirname, "../assets")

const mark = `<img class="mark" src="file://${LOGOS}/prooftell-mark.svg" />`
const brand = (style) =>
    `<img class="brand" style="${style}" src="file://${LOGOS}/prooftell-logo-inverse.svg" />`
const icons = new Set()
const i = (name) => {
    icons.add(name)
    return `<svg class="i"><use href="#${name}" /></svg>`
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

/** The mark's three shapes, large, behind a window: the stem, the bowl and where they meet. */
const shapes = (style) => `<svg class="shape" style="${style}" viewBox="0 0 140 160">
    <path fill="#4db38e" d="M32 0 H88 A52 52 0 0 1 88 104 H32 Z" />
    <path fill="#2f6bf0" d="M32 0 A32 32 0 0 1 64 32 V128 A32 32 0 0 1 0 128 V32 A32 32 0 0 1 32 0 Z" />
    <path fill="#1c3fbf" d="M32 76 A32 32 0 0 1 64 108 V128 A32 32 0 0 1 0 128 V108 A32 32 0 0 1 32 76 Z" />
    <path fill="#275c99" d="M32 76 A32 32 0 0 1 63.75 104 H32 Z" />
</svg>`

const NAV = [
    ["house", "Home"],
    ["square-check", "Tasks"],
    ["file-text", "Notes"],
    ["mail", "Emails"],
    ["phone", "Calls"],
    ["chart-no-axes-column", "Reports"],
    ["send", "Sequences"],
    ["workflow", "Workflows"],
]
const side = (on) => `<div class="side">
    <div class="ws"><b>B</b>Basepoint ${i("chevron-down")}</div>
    ${NAV.map(([icon, name]) => `<div class="n ${name === on ? "on" : ""}">${i(icon)}${name}</div>`).join("")}
    <div class="h">Records</div>
    <div class="n"><span class="sq">${i("building")}</span>Companies</div>
    <div class="n ${on === "People" ? "on" : ""}"><span class="sq">${i("user")}</span>People</div>
</div>`

const PEOPLE = [
    [
        "Maya Thompson",
        "#5b6ee1",
        "+1 202 555 0142",
        "maya@northwind.example",
        "Yes",
        "mobile",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Ethan Ramirez",
        "#c2578a",
        "+44 7700 900 321",
        "ethan@fabrikam.example",
        "Yes",
        "mobile",
        "undeliverable",
        "mailbox_rejected",
    ],
    [
        "Olivia Laurent",
        "#2d8f78",
        "+33 6 39 98 12 34",
        "olivia@atelier.example",
        "Yes",
        "mobile",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Liam Smith",
        "#b7791f",
        "+44 20 7946 0958",
        "liam@contoso.example",
        "Yes",
        "fixed_line",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Sofia Keller",
        "#7a56c9",
        "+1 500 555 0002",
        "sofia@inbox.example",
        "Yes",
        "voip",
        "risky",
        "disposable_domain",
    ],
    [
        "Noah Davis",
        "#3b82a6",
        "+1 500 555 0003",
        "noah@tailspin.example",
        "No",
        "unknown",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Ava Wilson",
        "#c05a3f",
        "+61 491 570 156",
        "ava@lakeshore.example",
        "Yes",
        "mobile",
        "risky",
        "mailbox_full",
    ],
    [
        "Lucas Martin",
        "#4f7d3a",
        "+33 6 39 98 56 78",
        "lucas@bistrot.example",
        "Yes",
        "mobile",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Isabella Rossi",
        "#a14d9c",
        "+1 202 555 0187",
        "isabella@studio.example",
        "Yes",
        "mobile",
        "risky",
        "domain_catch_all",
    ],
    [
        "Mason Clarke",
        "#50607e",
        "+44 7700 900 654",
        "mason@harbour.example",
        "Yes",
        "mobile",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Amelia Hart",
        "#3f7f8c",
        "+44 7700 900 118",
        "amelia@orchard.example",
        "Yes",
        "mobile",
        "deliverable",
        "mailbox_exists",
    ],
    [
        "Daniel Osei",
        "#94603a",
        "+1 202 555 0119",
        "daniel@foundry.example",
        "Yes",
        "mobile",
        "undeliverable",
        "mailbox_rejected",
    ],
]
const who = ([name, color], picked) =>
    `<div class="who">${picked ? `<span class="cb">${i("check")}</span>` : ""}<span class="av" style="background:${color}">${name
        .split(" ")
        .map((word) => word[0])
        .join("")}</span>${name}</div>`
const head = (icon, title) => `<th><span>${i(icon)}${title}</span></th>`

const people = () => `<div class="scene" id="scene-1">
    ${shapes("height: 820px; left: 1010px; top: -250px")}
    ${brand("left: 64px; top: 56px")}
    <div style="position:absolute; left: 64px; top: 124px; width: 900px">
        <h1>Know who you can reach</h1>
        <p class="lead">Check the phone numbers and email addresses of your people in Attio. The results are saved on each person, ready to filter and sort.</p>
    </div>
    <div class="win" style="left: 64px; top: 344px; width: 1352px; height: 640px">
        ${side("People")}
        <div class="main">
            <div class="bar"><span class="sq">${i("user")}</span>People<span class="r"><span class="btn">${i("list-filter")}Filter</span><span class="btn p">${i("plus")}New person</span></span></div>
            <table>
                <colgroup><col style="width:174px"/><col style="width:158px"/><col style="width:212px"/><col style="width:146px"/><col style="width:146px"/><col style="width:158px"/><col/></colgroup>
                <tr>${head("user", "Person")}${head("phone", "Phone numbers")}${head("at-sign", "Email addresses")}${head("type", "Phone valid")}${head("type", "Line type")}${head("type", "Email result")}${head("type", "Email reason")}</tr>
                ${PEOPLE.slice(0, 11)
                    .map(
                        (p) =>
                            `<tr><td>${who(p)}</td><td class="l">${p[2]}</td><td class="l">${p[3]}</td>${p
                                .slice(4)
                                .map((value) => `<td>${value}</td>`)
                                .join("")}</tr>`
                    )
                    .join("")}
            </table>
            <div style="position:absolute; left: 544px; right: 0; top: 50px; bottom: 0; border: 2.5px solid #2458e6; border-right: 0; border-bottom: 0; border-radius: 10px 0 0 0; background: rgba(36, 88, 230, 0.045)"></div>
            <div style="position:absolute; left: 544px; top: 17px; height: 34px; padding: 0 14px 0 11px; background: #2458e6; color: #fff; border-radius: 9px 9px 0 0; display:flex; align-items:center; gap: 9px; font-weight: 600">Saved by ProofTell</div>
        </div>
    </div>
</div>`

const bulk = () => `<div class="scene" id="scene-2">
    ${shapes("height: 980px; left: 505px; top: 210px")}
    ${brand("left: 64px; top: 56px")}
    <div style="position:absolute; left: 64px; top: 252px; width: 410px">
        <h1>Check a<br />whole list<br />at once</h1>
        <p class="lead">Select people and choose Check with ProofTell. You see how many values will be checked before anything runs.</p>
    </div>
    <div class="win" style="left: 560px; top: 88px; width: 1000px; height: 900px">
        <div class="main">
            <div class="bar"><span class="sq">${i("user")}</span>People</div>
            <table>
                <colgroup><col style="width:236px"/><col style="width:220px"/><col style="width:260px"/><col/></colgroup>
                <tr>${head("user", "Person")}${head("phone", "Phone numbers")}${head("at-sign", "Email addresses")}<th></th></tr>
                ${[...PEOPLE, ...PEOPLE.slice(2, 7).reverse()].map((p) => `<tr style="background:#edf3fe"><td>${who(p, true)}</td><td class="l">${p[2]}</td><td class="l">${p[3]}</td><td></td></tr>`).join("")}
            </table>
            <div style="position:absolute; inset: 0; background: rgba(255, 255, 255, 0.35)"></div>
        </div>
    </div>
    <div class="dialog" style="left: 646px; top: 208px; width: 690px; font-size: 20px; line-height: 29px">
        <div style="display:flex; align-items:center; gap: 12px; padding: 22px 28px; border-bottom: 1px solid #ececee; font-weight: 600"><span style="display:contents">${mark.replace('class="mark"', 'style="height: 24px"')}</span>Check with ProofTell<span style="margin-left:auto; color:#8b8f97; display:flex">${i("x").replace('class="i"', 'class="i" style="width:21px;height:21px"')}</span></div>
        <div style="padding: 24px 28px 26px">
            48 people selected. The first phone number and the first email address of each are sent to ProofTell to be checked, and the results are saved on the person.
            ${[
                ["Phone numbers (41)", 22],
                ["Email addresses (46)", 18],
            ]
                .map(
                    ([label, top]) =>
                        `<div style="margin-top:${top}px"><div style="color:#6d7178; font-size: 17.5px; line-height: 25px">${label}</div><span class="cb" style="margin-top: 8px; width: 24px; height: 24px; border-radius: 7px">${i("check").replace('class="i"', 'class="i" style="width:16px;height:16px"')}</span></div>`
                )
                .join("")}
            <div style="margin-top: 24px; border: 1px solid #e6e7ea; background: #f8f8f9; border-radius: 10px; padding: 14px 16px; display:flex; gap: 12px; align-items:center; font-size: 18px; line-height: 25px">${i("info").replace('class="i"', 'class="i" style="width:20px;height:20px;color:#6d7178"')}Each check is charged from your ProofTell balance.</div>
        </div>
        <div style="border-top: 1px solid #ececee; padding: 18px 28px; display:flex; justify-content:flex-end"><span class="btn p" style="height: 46px; border-radius: 11px; font-size: 19px; padding: 0 20px; gap: 11px">Check 87 values ${i("corner-down-left").replace('class="i"', 'class="i" style="width:19px;height:19px"')}</span></div>
    </div>
</div>`

const node = (x, y, icon, title, text, extra = "") =>
    `<div class="node ${extra}" style="left:${x}px; top:${y}px"><div class="t">${icon === "mark" ? mark : `<span class="ico">${i(icon)}</span>`}${title}</div><div class="d">${text}</div></div>`
const dot = (x, y, color = "#8fb0f7") =>
    `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2" />`

const workflow = () => `<div class="scene" id="scene-3">
    ${shapes("height: 760px; left: -190px; top: 330px")}
    ${brand("left: 64px; top: 56px")}
    <div style="position:absolute; left: 64px; top: 124px; width: 1250px">
        <h1>Four checks for your workflows</h1>
        <p class="lead" style="width: 860px">Check a phone number, an email address or an IP address, or score the three together. Branch on the answer.</p>
    </div>
    <div class="win" style="left: 64px; top: 344px; width: 1352px; height: 640px">
        <div class="main">
            <div class="bar">${i("workflow")}<span style="color:#6d7178; font-weight:500">Workflows</span><span style="color:#c3c5ca">/</span>Check new people<span class="r"><span class="btn" style="border:0">Editor</span><span class="btn" style="border:0; color:#6d7178">Runs</span><span class="btn p">Publish changes</span></span></div>
            <div class="canvas">
                <svg class="wires" fill="none" stroke="#b9c4da" stroke-width="2">
                    <path d="M282 262 H342" /><path d="M568 262 H628" />
                    <path d="M854 244 H884 Q900 244 900 228 V118 Q900 102 916 102 H944" />
                    <path d="M854 280 H884 Q900 280 900 296 V376 Q900 392 916 392 H944" />
                    ${[
                        [282, 262],
                        [568, 262],
                        [854, 244],
                        [854, 280],
                    ]
                        .map(([x, y]) => dot(x, y))
                        .join("")}
                </svg>
                <span class="tag" style="left: 56px; top: 197px; background:#e8effe; color:#266df0">Trigger</span>
                ${node(56, 226, "user-plus", "Record created", "When a person is created")}
                ${node(342, 226, "mark", "Verify an email address", "The person&rsquo;s email address", "on")}
                ${node(628, 226, "git-branch", "Switch", "On the email verdict")}
                ${node(944, 356, "send", "Enroll in sequence", "The mailbox exists")}
                <div class="dialog" style="left: 944px; top: 40px; width: 344px; border-radius: 13px; padding: 8px; font-size: 16px; box-shadow: 0 18px 50px rgba(20, 24, 40, 0.18), 0 0 0 1px rgba(20,22,28,.08)">
                    <div style="height: 40px; display:flex; align-items:center; padding: 0 11px; border-bottom: 1px solid #ececee; margin: 0 -8px 6px; padding-left: 19px; font-weight: 500">ProofTell<span style="width:1.5px; height:19px; background:#266df0; margin-left:2px"></span></div>
                    <div style="color:#8b8f97; font-size: 13.5px; padding: 6px 11px">ProofTell</div>
                    ${["Assess the risk of an identity", "Look up an IP address", "Look up a phone number", "Verify an email address"].map((title, n) => `<div style="height: 44px; display:flex; align-items:center; gap: 12px; padding: 0 11px; border-radius: 9px; font-weight: 550; ${n === 2 ? "background:#f0f1f3" : ""}">${mark}${title}</div>`).join("")}
                </div>
                <div class="dialog" style="left: 520px; top: 462px; height: 46px; border-radius: 12px; padding: 0 8px; display:flex; align-items:center; gap: 6px; font-weight: 550; box-shadow: 0 6px 20px rgba(20, 24, 40, 0.12), 0 0 0 1px rgba(20,22,28,.07)">
                    <span class="btn" style="border:0">${i("search")}100%${i("chevron-down")}</span><span class="btn" style="border:0; padding: 0 8px">${i("hand")}</span><span class="btn p" style="padding: 0 8px">${i("mouse-pointer-2")}</span><span class="btn" style="border:0">${i("plus")}Add block</span>
                </div>
            </div>
        </div>
    </div>
</div>`

const REASONS = [
    [
        "smartphone",
        "VoIP number",
        "The number is a VoIP line, easy to obtain anonymously.",
        "#392a51",
        "#c7a7ff",
    ],
    ["mail", "Disposable email", "The address uses a disposable provider.", "#1c3a44", "#7cceeb"],
    ["globe", "Tor exit node", "The IP address is a Tor exit node.", "#4b2533", "#f999ba"],
]
const output = (label, value, big) =>
    `<div style="margin-top: ${big ? 16 : 18}px"><div style="color:#7b7f87; font-size: 17px; line-height: 24px">${label}</div><div style="font-weight: 600; margin-top: 3px; ${big ? "font-size: 44px; line-height: 50px; letter-spacing: -0.03em" : "font-size: 21px; line-height: 28px"}">${value}</div></div>`

const score = () => `<div class="scene" id="scene-4">
    ${shapes("height: 1000px; left: 830px; top: -40px")}
    ${brand("left: 64px; top: 56px")}
    <div style="position:absolute; left: 64px; top: 196px; width: 600px">
        <h1>One score,<br />with its reasons</h1>
        <p class="lead">Assess a phone number, an email address and an IP address in one workflow step.</p>
        ${REASONS.map(
            (
                [icon, title, text, soft, ink],
                n
            ) => `<div style="display:flex; gap: 18px; align-items:center; margin-top: ${n ? 22 : 46}px">
            <span style="width: 54px; height: 54px; border-radius: 13px; background:${soft}; color:${ink}; display:grid; place-items:center; flex:none">${i(icon).replace('class="i"', 'class="i" style="width:26px;height:26px"')}</span>
            <span><b style="font-size: 23px; font-weight: 600; line-height: 30px; display:block">${title}</b><span style="font-size: 19px; line-height: 27px; color:#a6b0c6">${text}</span></span></div>`
        ).join("")}
    </div>
    <div class="dialog" style="left: 770px; top: 86px; width: 600px; padding: 30px 34px; font-size: 19px">
        <div style="display:flex; align-items:center; gap: 16px">${mark.replace('class="mark"', 'style="height: 36px"')}<span><b style="font-size: 22px; font-weight: 600; display:block; line-height: 28px">Assess the risk of an identity</b><span style="color:#7b7f87; font-size: 16.5px">ProofTell</span></span>
            <span style="margin-left:auto; background:#e2f6ea; color:#157a45; font-weight: 550; font-size: 16.5px; border-radius: 8px; padding: 5px 11px; display:flex; gap: 7px; align-items:center">${i("check")}Completed</span></div>
        <div style="border-top: 1px solid #ececee; margin: 24px -34px 0; padding: 22px 34px 0">
            <b style="font-weight: 600">Configuration</b>
            ${[
                ["Phone number", "+15005550002"],
                ["Email address", "disposable@sandbox.prooftell.com"],
                ["IP address", "203.0.113.66"],
            ]
                .map(
                    ([label, value]) =>
                        `<div style="display:flex; align-items:center; margin-top: 11px"><span style="width: 150px; color:#7b7f87; font-size: 17px">${label}</span><span style="flex:1; border: 1px solid #e2e3e6; border-radius: 9px; height: 42px; display:flex; align-items:center; padding: 0 14px; font-size: 17.5px">${value}</span></div>`
                )
                .join("")}
        </div>
        <div style="border-top: 1px solid #ececee; margin: 26px -34px 0; padding: 22px 34px 0">
            <b style="font-weight: 600">Outputs</b>
            <div style="display:flex; gap: 90px">${output("Score", "95", true)}${output("Verdict", "deny", true)}</div>
            ${output("Reasons", "phone_voip,email_disposable,ip_tor")}
            ${output("Assessment id", "asm_uevezsnajjrt3t2r")}
        </div>
    </div>
</div>`

async function main() {
    const scenes = [people(), bulk(), workflow(), score()].join("\n")
    const html = fs
        .readFileSync(path.join(__dirname, "listing.html"), "utf8")
        .replace("<!--ICONS-->", [...icons].map(symbol).join(""))
        .replace("<!--SCENES-->", scenes)
    const page_ = path.join(__dirname, ".listing.tmp.html")
    fs.writeFileSync(page_, html)
    const browser = await chromium.launch({executablePath: process.env.CH})
    try {
        const page = await browser.newPage({
            viewport: {width: 1480, height: 924},
            deviceScaleFactor: 2,
        })
        await page.goto(`file://${page_}`)
        await page.evaluate(() => document.fonts.ready)
        for (const n of [1, 2, 3, 4])
            await page
                .locator(`#scene-${n}`)
                .screenshot({path: path.join(ASSETS, `listing-${n}.png`)})
    } finally {
        await browser.close()
        fs.unlinkSync(page_)
    }
}

main().catch((error) => {
    console.error(error.message)
    process.exit(1)
})
