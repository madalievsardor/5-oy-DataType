let ism = prompt("Ismingizni kiriting")
let familiya = prompt("Familiyangizni kiriting")
let yosh = +prompt("Yoshingizni kiriting")
let yil = +prompt("Hozirgi yilni kiriting")

console.log(
  `Ismi: ${ism} (type: ${typeof ism})\n` +
  `Familiyasi: ${familiya} (type: ${typeof familiya})\n` +
  `Yoshi: ${yosh} (type: ${typeof yosh})\n` +
  `Tug'ilgan yilingiz: ${yil - yosh} (type: ${typeof (yil - yosh)})`
)
