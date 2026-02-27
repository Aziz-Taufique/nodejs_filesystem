import {readFile, writeFile} from "fs/promises"

// console.log(import.meta.url) // it prints file path.

    const file = new URL("./index.html ", import.meta.url)
    let content = await readFile(file, "utf-8")
    // console.log(content)

const data = {
    name: "aziz",
    foo: "bar"
}

for(const [key, value] of Object.entries(data)){
    content = content.replace(`{{${key}}}`, value) 
}
console.log(content)

await writeFile(new URL("./fileFile.html", import.meta.url), content)