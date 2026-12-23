// Renders the app's and the developer account's logo in Attio, assets/logo-800.png: the ProofTell mark
// (design/system/assets/Logos/prooftell-mark.svg) on a white 800 x 800 square with clear space around it. Attio asks for
// a PNG of 560 x 560 at least, opaque, square corners (it rounds them itself). Playwright and Chromium come from outside
// the repo, as for hubspot/scripts/icon.cjs:
//   NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/icon.cjs
"use strict"

const {chromium} = require("playwright")
const fs = require("fs")
const path = require("path")

const SIZE = 800
const MARK = 440
const source = path.join(__dirname, "../../../design/system/assets/Logos/prooftell-mark.svg")
const target = path.join(__dirname, "../assets/logo-800.png")

async function main() {
    const svg = fs
        .readFileSync(source, "utf8")
        .replace(/ width="140" height="160"/, ` height="${MARK}"`)
    const browser = await chromium.launch({executablePath: process.env.CH})
    const page = await browser.newPage({viewport: {width: SIZE, height: SIZE}})
    await page.setContent(
        `<body style="margin:0;height:100vh;background:#fff;display:flex;align-items:center;justify-content:center">${svg}</body>`
    )
    await page.screenshot({path: target, type: "png"})
    await browser.close()
}

main().catch((error) => {
    console.error(error.message)
    process.exit(1)
})
