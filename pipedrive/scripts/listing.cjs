// Renders the pictures of the public app's form into assets/: prooftell-pipedrive-integration-1.png to -4.png (the
// listing's, 2880 x 1800) and onboarding-1.png to -4.png (1440 x 800, under 300 KB: the form's rules, which outrank
// Pipedrive's documentation). What they may show is in listing.html; the icons are Lucide's, read from the dashboard's
// packages. Playwright and Chromium come from outside the repo:
//   NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/listing.cjs
"use strict"

const {chromium} = require("playwright")
const fs = require("fs")
const path = require("path")

const LUCIDE = path.join(__dirname, "../../../app/node_modules/@lucide/vue/dist/esm/icons")
const LOGOS = path.join(__dirname, "../../../design/system/assets/Logos")
const ASSETS = path.join(__dirname, "../assets")

const mark = (height) =>
    `<img style="height:${height}px; flex:none" src="file://${LOGOS}/prooftell-mark.svg" />`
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

/** The mark's shapes, large, behind a window. */
const shapes = (style) => `<svg class="shape" style="${style}" viewBox="0 0 140 160">
    <path fill="#4db38e" d="M32 0 H88 A52 52 0 0 1 88 104 H32 Z" />
    <path fill="#2f6bf0" d="M32 0 A32 32 0 0 1 64 32 V128 A32 32 0 0 1 0 128 V32 A32 32 0 0 1 32 0 Z" />
    <path fill="#1c3fbf" d="M32 76 A32 32 0 0 1 64 108 V128 A32 32 0 0 1 0 128 V108 A32 32 0 0 1 32 76 Z" />
    <path fill="#275c99" d="M32 76 A32 32 0 0 1 63.75 104 H32 Z" />
</svg>`

// Name, email, phone, then what ProofTell saves: line type, email verdict.
const PEOPLE = [
    ["Maya Thompson", "maya@northwind.example", "+1 202 555 0142", "mobile", "deliverable"],
    ["Ethan Ramirez", "ethan@fabrikam.example", "+44 7700 900321", "mobile", "undeliverable"],
    ["Olivia Laurent", "olivia@atelier.example", "+33 6 39 98 12 34", "mobile", "deliverable"],
    ["Liam Smith", "liam@contoso.example", "+44 20 7946 0958", "fixed_line", "deliverable"],
    ["Sofia Keller", "sofia@inbox.example", "+1 500 555 0002", "voip", "risky"],
    ["Ava Wilson", "ava@lakeshore.example", "+61 491 570 156", "mobile", "deliverable"],
    ["Lucas Martin", "lucas@bistrot.example", "+33 6 39 98 56 78", "mobile", "deliverable"],
    ["Isabella Rossi", "isabella@studio.example", "+1 202 555 0187", "mobile", "risky"],
    ["Mason Clarke", "mason@harbour.example", "+44 7700 900654", "mobile", "deliverable"],
    ["Amelia Hart", "amelia@orchard.example", "+44 7700 900118", "mobile", "deliverable"],
    ["Daniel Osei", "daniel@foundry.example", "+1 202 555 0119", "mobile", "undeliverable"],
    ["Noah Davis", "noah@tailspin.example", "+1 202 555 0163", "mobile", "deliverable"],
]
const MORE = [
    ["Chloe Bennett", "chloe@meadow.example", "+61 491 570 157"],
    ["Hugo Lefevre", "hugo@papeterie.example", "+33 6 39 98 90 12"],
    ["Grace Okafor", "grace@riverside.example", "+44 7700 900277"],
]
const tick = (on) => `<span class="tick ${on ? "on" : ""}">${on ? i("check") : ""}</span>`
const NAV = [
    ["target", "Leads"],
    ["circle-dollar-sign", "Deals"],
    ["clipboard-check", "Projects"],
    ["mail", "Sales Inbox"],
    ["calendar", "Activities"],
    ["contact", "Contacts"],
    ["chart-line", "Insights"],
    ["ellipsis", "More"],
]
const nav = `<div class="nav">${NAV.map(([icon, name]) => `<span class="${name === "Contacts" ? "on" : ""}">${i(icon)}${name}</span>`).join("")}</div>`
const crumb = `<div class="crumb"><i>Contacts</i><i>/</i>People</div>`

const list = () => `<div class="scene" id="listing-1">
    ${shapes("height: 800px; left: 990px; top: -270px")}
    ${brand}
    <div class="copy" style="left: 60px; top: 122px; width: 850px">
        <h1>Know who you can reach</h1>
        <p class="lead">Check the phone numbers and email addresses of your people in Pipedrive. The results are saved on each person, ready to filter and sort.</p>
    </div>
    <div class="win" style="left: 60px; top: 350px; width: 1320px; height: 640px">
        ${nav}
        <div class="main">
            ${crumb}
            <div class="tools"><span class="b go">${i("plus")}Person</span><span class="end"><span class="b">${i("list-filter")}Filter</span><span class="b" style="padding: 0 10px">${i("ellipsis")}</span></span></div>
            <table>
                <colgroup><col style="width:42px"/><col style="width:172px"/><col style="width:236px"/><col style="width:186px"/><col style="width:232px"/><col/></colgroup>
                <tr><th>${tick(false)}</th><th>Name</th><th>Email</th><th>Phone</th><th>ProofTell: line type</th><th>ProofTell: email verdict</th></tr>
                ${PEOPLE.map(([name, email, phone, line, verdict]) => `<tr><td>${tick(false)}</td><td>${name}</td><td><a>${email}</a></td><td><a>${phone}</a></td><td>${line}</td><td>${verdict}</td></tr>`).join("")}
            </table>
        </div>
    </div>
    <div class="hl" style="left: 885px; top: 466px; width: 496px; height: 470px"></div>
    <div class="note" style="left: 886px; top: 412px">${i("check")}Saved by ProofTell</div>
</div>`

const MENU = [
    ["upload", "Export filter results"],
    ["map-pin", "Show on map"],
    ["download", "Import data"],
    ["merge", "Merge duplicates"],
    ["rotate-ccw", "Restore data"],
]
const select = () => `<div class="scene" id="listing-2">
    ${shapes("height: 940px; left: 478px; top: 200px")}
    ${brand}
    <div class="copy" style="left: 60px; top: 232px; width: 400px">
        <h1>Check the people you choose</h1>
        <p class="lead">Tick them in your list and choose Check with ProofTell. The price is shown before anything runs.</p>
    </div>
    <div class="win" style="left: 540px; top: 84px; width: 960px; height: 860px; font-size: 17px">
        <div class="main">
            ${crumb}
            <div class="tools"><span class="b">${i("mail")}Send group email</span><span class="b">${i("calendar")}Schedule activity</span><span class="end" style="margin-right: 74px"><span class="b" style="padding: 0 10px; background:#eceef2">${i("ellipsis")}</span></span></div>
            <table>
                <colgroup><col style="width:46px"/><col style="width:190px"/><col style="width:256px"/><col/></colgroup>
                <tr><th><span class="tick on">${i("minus")}</span></th><th>Name</th><th>Email</th><th>Phone</th></tr>
                ${[...PEOPLE, ...MORE].map(([name, email, phone], n) => `<tr class="${n < 7 ? "on" : ""}" style="height: 46px"><td>${tick(n < 7)}</td><td>${name}</td><td><a>${email}</a></td><td><a>${phone}</a></td></tr>`).join("")}
            </table>
            <div class="menu" style="left: 488px; top: 116px; width: 360px">
                ${MENU.map(([icon, title]) => `<div>${i(icon)}${title}</div>`).join("")}<hr />
                <div style="height: 48px; font-weight: 600; padding-left: 42px">${mark(22)}Check with ProofTell<span class="end">${i("arrow-up-right")}</span></div>
            </div>
        </div>
    </div>
    <div class="hl" style="left: 541px; top: 248px; width: 45px; height: 330px"></div>
    <div class="note" style="left: 384px; top: 250px"><b>1</b>Tick people</div>
    <div class="note" style="left: 1164px; top: 150px"><b>2</b>Open the menu</div>
    <div class="hl" style="left: 1034px; top: 424px; width: 348px; height: 50px"></div>
    <div class="note" style="left: 1014px; top: 428px; padding: 0 12px 0 13px"><b>3</b></div>
</div>`

const PHONE = [
    ["Mobile", 31, "#6a1cb8"],
    ["Landline", 6, "#9d63cf"],
    ["VoIP", 3, "#be98e0"],
    ["Not valid", 2, "#dcc6ee"],
    ["No phone number", 6, "#e1e6ee"],
]
const EMAIL = [
    ["Deliverable", 35, "#118dcc"],
    ["Risky", 5, "#5db1dc"],
    ["Undeliverable", 6, "#97cee9"],
    ["No email address", 2, "#e1e6ee"],
]
const found = (title, icon, soft, ink, rows) => `<div class="card" style="flex: 1; padding: 22px 24px 10px">
    <div style="display:flex; align-items:center; gap: 13px; font-weight: 650; font-size: 19px"><span class="tile" style="background:${soft}; color:${ink}">${i(icon)}</span>${title}</div>
    <div class="share">${rows.map(([, n, color]) => `<span style="flex:${n}; background:${color}"></span>`).join("")}</div>
    ${rows.map(([name, n, color]) => `<div class="line"><u style="background:${color}"></u>${name}<b>${n}</b></div>`).join("")}
</div>`
const results = () => `<div class="scene" id="listing-3">
    ${shapes("height: 900px; left: 1010px; top: -200px")}
    ${brand}
    <div class="copy" style="left: 60px; top: 218px; width: 420px">
        <h1>See what was found, then save it</h1>
        <p class="lead">Mobile, landline or VoIP. Deliverable, risky or undeliverable. One click writes each result on its person in Pipedrive.</p>
    </div>
    <div class="win" style="left: 530px; top: 76px; width: 850px; height: 880px; background: #f5f7fb; font-size: 17.5px; line-height: 24px; color: #0e1530">
        <div class="main" style="padding: 34px 36px">
            <div style="display:flex; align-items:center; gap: 14px">${mark(34)}<b style="font-size: 27px; font-weight: 650; letter-spacing: -0.02em">Basepoint — selected people.csv</b><span style="background:#dff3e8; color:#0f6b45; border-radius: 14px; padding: 3px 13px; font-size: 15.5px; font-weight: 550; display:flex; align-items:center; gap: 6px">${i("check")}Complete</span></div>
            <div style="margin-top: 10px; color:#4a5470">48 rows from Pipedrive</div>
            <div class="card" style="margin-top: 24px; padding: 28px 30px; display:flex; align-items:center">
                <div><div style="font-size: 15px; font-weight: 650; letter-spacing: 0.08em; color:#4a5470">GOOD ROWS</div>
                    <div style="margin-top: 12px; color:#4a5470; font-size: 19px"><b style="font-size: 60px; line-height: 60px; font-weight: 650; color:#0e1530; letter-spacing:-0.03em">33</b>&nbsp; of 48 unique rows</div>
                    <div style="margin-top: 12px; color:#4a5470">A mobile or landline number<br />and a deliverable mailbox.</div></div>
                <div style="margin-left:auto; width: 288px; display:grid; gap: 12px; font-weight: 550">
                    ${["Download the good rows", "Download every row", "Write results to Pipedrive"].map((title, n) => `<span style="height: 52px; border-radius: 9px; display:grid; place-items:center; border: 1.5px solid ${n ? "#77829c" : "#2458e6"}; background:${n ? "#fff" : "#2458e6"}; color:${n ? "#0e1530" : "#fff"}">${title}</span>`).join("")}
                </div>
            </div>
            <div style="margin: 32px 0 16px; font-weight: 650; font-size: 21px">What was found</div>
            <div style="display:flex; gap: 20px; align-items:flex-start">
                ${found("Phone", "smartphone", "#f1e9fc", "#6a1cb8", PHONE)}
                ${found("Email", "mail", "#e0f2fc", "#0b6a99", EMAIL)}
            </div>
        </div>
    </div>
    <div class="hl" style="left: 1018px; top: 355px; width: 304px; height: 66px"></div>
    <div class="note" style="left: 1064px; top: 434px">${i("check")}Saved on each person</div>
</div>`

const DETAILS = [
    ["First name", "Maya"],
    ["Last name", "Thompson"],
    ["ProofTell: phone valid", "true"],
    ["ProofTell: phone (E.164)", "+12025550142"],
    ["ProofTell: line type", "mobile"],
    ["ProofTell: phone country", "US"],
    ["ProofTell: email verdict", "deliverable"],
    ["ProofTell: email reason", "mailbox_exists"],
    ["ProofTell: checked on", "December 24, 2026"],
]
const person = () => `<div class="scene" id="listing-4">
    ${shapes("height: 940px; left: 490px; top: 130px")}
    ${brand}
    <div class="copy" style="left: 60px; top: 214px; width: 410px">
        <h1>The answer is on the person</h1>
        <p class="lead">ProofTell writes in its own fields only. Use them in filters, list columns and reports.</p>
    </div>
    <div class="win" style="left: 540px; top: 84px; width: 960px; height: 860px; font-size: 18px; line-height: 25px">
        <div class="main">
            <div style="height: 92px; border-bottom: 1px solid #e2e3e8; display:flex; align-items:center; gap: 16px; padding: 0 28px; font-size: 29px; font-weight: 600"><span style="width: 48px; height: 48px; border-radius: 50%; background:#dcebfc; color:#1f6fd6; display:grid; place-items:center">${i("user", "width:27px; height:27px")}</span>Maya Thompson<span class="b go" style="margin-left: 420px; font-size: 17px; height: 42px">${i("plus")}Deal</span></div>
            <div style="position:absolute; left: 570px; right: 0; top: 92px; bottom: 0; background:#f3f4f7; border-left: 1px solid #e2e3e8; padding: 24px 22px"><div style="background:#fff; border: 1px solid #dfe1e7; border-radius: 11px; width: 420px">
                <div style="display:flex; border-bottom: 1px solid #e2e3e8; font-weight: 550; font-size: 17px">${[
                    ["calendar", "Activity"],
                    ["notebook-pen", "Notes"],
                    ["phone", "Call"],
                ]
                    .map(([icon, title], n) => `<span style="display:flex; align-items:center; gap: 8px; height: 50px; padding: 0 15px; ${n ? "color:#5a5d69" : "color:#0b62c4; border-bottom: 3px solid #1f6fd6; background:#eaf3fd"}">${i(icon)}${title}</span>`)
                    .join("")}</div>
                <div style="padding: 20px 17px; color:#7a7d88; font-size: 17px">Click here to add an activity...</div></div></div>
            <div style="padding: 24px 28px 22px; width: 570px; border-bottom: 1px solid #e2e3e8">
                <div style="display:flex; align-items:center; gap: 10px; font-weight: 650; font-size: 20px">${i("chevron-up")}Summary</div>
                <div style="display:flex; align-items:center; gap: 14px; margin-top: 16px">${i("mail")}<span><a style="color:#0b62c4">maya@northwind.example</a> (Work)</span></div>
                <div style="display:flex; align-items:center; gap: 14px; margin-top: 11px">${i("phone")}<span><a style="color:#0b62c4">+1 202 555 0142</a> (Work)</span></div>
            </div>
            <div style="padding: 24px 28px">
                <div style="display:flex; align-items:center; gap: 10px; font-weight: 650; font-size: 20px; margin-bottom: 14px">${i("chevron-up")}Details</div>
                ${DETAILS.map(([label, value]) => `<div style="display:flex; height: 47px; align-items:center; gap: 22px"><span style="width: 246px; text-align:right; color:#5a5d69; font-weight: 550; font-size: 16.5px">${label}</span><span style="font-weight: 500">${value}</span></div>`).join("")}
            </div>
        </div>
    </div>
    <div class="hl" style="left: 566px; top: 483px; width: 508px; height: 328px"></div>
    <div class="note" style="left: 1050px; top: 626px">${i("check")}Added by ProofTell</div>
</div>`

const g = (width, more = "", dark = "") =>
    `<span class="g ${dark}" style="width:${width}px; ${more}"></span>`
const rows = (count, ticked, cells) =>
    Array.from({length: count}, (_, n) => `<div style="height: 36px; display:flex; align-items:center; gap: 14px; padding: 0 16px; border-top: 1px solid #e4e5ea; ${n < ticked ? "background:#e9f2fd" : ""}">${tick(n < ticked)}${cells(n)}</div>`).join("")
const wide = [96, 78, 104, 88, 70, 98, 84, 92]

const steps = () => [
    `<div class="step" id="onboarding-1">
        <div style="inset: 0 auto 0 0; width: 92px; background:#211c52; padding: 20px 14px; display:grid; gap: 15px; align-content:start">${[52, 40, 58, 46].map((w, n) => `<span class="g" style="width:${w}px; background:${n === 2 ? "#8f7cf0" : "#4a4386"}"></span>`).join("")}</div>
        <div style="left: 92px; right: 0; top: 0; height: 58px; display:flex; align-items:center; padding: 0 18px; gap: 10px">${g(104, "height: 26px; border-radius: 7px")}${g(88, "height: 26px; border-radius: 7px")}<span class="b" style="margin-left:auto; padding: 0 9px; height: 32px; background:#eceef2">${i("ellipsis")}</span></div>
        <div style="left: 92px; right: 0; top: 58px">${rows(9, 4, (n) => g(wide[n % 8], "", "d") + g(120) + g(90))}</div>
        <div class="menu" style="right: 18px; top: 52px; width: 262px; padding: 8px 0">${[130, 104, 118].map((w) => `<div style="height: 32px">${g(16, "height: 16px")}${g(w)}</div>`).join("")}<hr /><div style="height: 46px; font-weight: 650; font-size: 16.5px">${mark(21)}Check with ProofTell</div></div>
        <div class="hl" style="right: 22px; top: 171px; width: 254px; height: 46px"></div>
    </div>`,
    `<div class="step" id="onboarding-2" style="background:#f5f7fb">
        <div style="left: 36px; top: 28px; display:flex; align-items:center; gap: 11px">${mark(28)}${g(170, "height: 15px", "d")}</div>
        <div style="left: 36px; right: 36px; top: 76px; display:grid; gap: 12px">${[
            ["smartphone", "Phone", "#f1e9fc", "#6a1cb8"],
            ["mail", "Email", "#e0f2fc", "#0b6a99"],
        ]
            .map(([icon, title, soft, ink]) => `<div style="height: 62px; border: 2px solid #2458e6; border-radius: 10px; background:#e9effe; display:flex; align-items:center; gap: 14px; padding: 0 18px; font-weight: 650; font-size: 18px">${tick(true)}<span class="tile" style="background:${soft}; color:${ink}">${i(icon)}</span>${title}${g(70, "margin-left:auto", "d")}</div>`)
            .join("")}</div>
        <div class="card" style="left: 36px; right: 36px; top: 236px; height: 92px; display:flex; align-items:center; padding: 0 24px; gap: 22px"><span style="font-weight: 600; font-size: 17px">Price</span>${g(110, "height: 26px", "d")}<span style="margin-left:auto; height: 44px; width: 116px; border-radius: 9px; background:#2458e6; color:#fff; font-weight: 600; font-size: 17px; display:flex; align-items:center; justify-content:center; gap: 8px">${i("play")}Run</span></div>
        <div class="hl" style="left: 46px; top: 250px; width: 226px; height: 64px"></div>
    </div>`,
    `<div class="step" id="onboarding-3" style="background:#f5f7fb">
        <div style="left: 36px; top: 28px; display:flex; align-items:center; gap: 11px">${mark(28)}${g(170, "height: 15px", "d")}<span style="background:#dff3e8; color:#0f6b45; border-radius: 13px; padding: 3px 12px; font-weight: 600; display:flex; align-items:center; gap: 6px">${i("check")}Complete</span></div>
        <div class="card" style="left: 36px; right: 36px; top: 76px; height: 124px"></div>
        <div style="left: 62px; top: 102px; display:grid; gap: 14px">${g(120)}${g(86, "height: 30px", "d")}${g(180)}</div>
        <div style="right: 62px; top: 110px; width: 262px; height: 56px; border-radius: 10px; background:#2458e6; color:#fff; font-size: 18px; font-weight: 650; display:grid; place-items:center">Write results to Pipedrive</div>
        <div style="left: 36px; right: 36px; top: 220px; display:flex; gap: 16px">${[PHONE, EMAIL].map((all) => `<div class="card" style="flex:1; padding: 18px 20px; height: 108px"><span style="display:flex; gap: 3px; height: 15px; border-radius: 5px; overflow:hidden">${all.map(([, n, color]) => `<span style="flex:${n}; background:${color}"></span>`).join("")}</span><div style="display:grid; gap: 13px; margin-top: 17px">${g(150)}${g(110)}</div></div>`).join("")}</div>
        <div class="hl" style="right: 53px; top: 101px; width: 280px; height: 74px; background: none"></div>
    </div>`,
    `<div class="step" id="onboarding-4">
        <div style="left: 0; right: 0; top: 0; height: 62px; display:flex; align-items:center; padding: 0 20px; gap: 12px">${g(104, "height: 28px; border-radius: 7px")}<span class="b" style="margin-left:auto; height: 38px; font-size: 16px; border: 2px solid #2458e6; color:#2458e6">${i("list-filter")}Email verdict is deliverable</span></div>
        <div style="left: 0; right: 0; top: 62px"><div style="height: 40px; display:flex; align-items:center; gap: 14px; padding: 0 16px; border-top: 1px solid #e4e5ea; font-weight: 650">${tick(false)}${g(70, "margin-right: 48px", "d")}${g(60, "margin-right: 62px", "d")}<span style="width: 128px">Line type</span><span>Email verdict</span></div>${rows(8, 0, (n) => `<span style="width: 118px">${g(wide[n], "", "d")}</span><span style="width: 122px">${g(108)}</span><span style="width: 128px">${n === 3 ? "fixed_line" : "mobile"}</span><span>deliverable</span>`)}</div>
        <div class="hl" style="left: 303px; top: 66px; width: 268px; height: 285px"></div>
    </div>`,
]

async function main() {
    const scenes = [list(), select(), results(), person(), ...steps()].join("\n")
    const html = fs
        .readFileSync(path.join(__dirname, "listing.html"), "utf8")
        .replace("<!--ICONS-->", [...icons].map(symbol).join(""))
        .replace("<!--SCENES-->", scenes)
    const source = path.join(__dirname, ".listing.tmp.html")
    fs.writeFileSync(source, html)
    const browser = await chromium.launch({executablePath: process.env.CH})
    const shoot = async (scale, names) => {
        const page = await browser.newPage({
            viewport: {width: 1440, height: 900},
            deviceScaleFactor: scale,
        })
        await page.goto(`file://${source}`)
        await page.evaluate(() => document.fonts.ready)
        for (const [id, name] of names) {
            // Alone on the page: one that stands below others lost its last 20 pixels.
            await page.addStyleTag({content: `.scene, .step { display: none } #${id} { display: block !important }`})
            await page.locator(`#${id}`).screenshot({path: path.join(ASSETS, `${name}.png`)})
            await page.evaluate(() => document.head.lastElementChild.remove())
        }
    }
    const four = [1, 2, 3, 4]
    try {
        await Promise.all([
            shoot(2, four.map((n) => [`listing-${n}`, `prooftell-pipedrive-integration-${n}`])),
            shoot(1440 / 648, four.map((n) => [`onboarding-${n}`, `onboarding-${n}`])),
        ])
    } finally {
        await browser.close()
        fs.unlinkSync(source)
    }
}

main().catch((error) => {
    console.error(error.message)
    process.exit(1)
})
